import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BooleanSchema, ListProtocolsListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListProtocolsListsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListProtocolsLists: t.procedure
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
    .output(ListProtocolsListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
