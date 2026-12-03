import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, ListAppsListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAppsListsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAppsLists: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DefaultLists?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
          ),
        ),
      }),
    )
    .output(ListAppsListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
