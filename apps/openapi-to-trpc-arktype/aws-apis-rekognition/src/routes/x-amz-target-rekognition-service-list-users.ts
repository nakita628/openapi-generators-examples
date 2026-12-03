import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionIdSchema, ListUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListUsersRouter = t.router({
  postXAmzTargetRekognitionServiceListUsers: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        CollectionId: type(CollectionIdSchema).and(
          type('unknown').describe('The ID of an existing collection.'),
        ),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
