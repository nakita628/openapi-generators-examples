import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeSessionsResponseSchema,
  SessionFilterListSchema,
  SessionStateSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeSessionsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeSessions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        State: type(SessionStateSchema).and(
          type('unknown').describe(
            'The session status to retrieve a list of sessions for. For example, "Active".',
          ),
        ),
        'Filters?': type(SessionFilterListSchema).and(
          type('unknown').describe(
            'One or more filters to limit the type of sessions returned by the request.',
          ),
        ),
      }),
    )
    .output(DescribeSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
