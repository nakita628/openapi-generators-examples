import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataSourceIdSchema,
  IndexIdSchema,
  ListGroupsOlderThanOrderingIdResponseSchema,
  PrincipalOrderingIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingId: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe(
            'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
          ),
        ),
        'DataSourceId?': type(DataSourceIdSchema).and(
          type('unknown').describe(
            'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
          ),
        ),
        OrderingId: type(PrincipalOrderingIdSchema).and(
          type('unknown').describe(
            'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          ),
        ),
      }),
    )
    .output(ListGroupsOlderThanOrderingIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
