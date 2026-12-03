import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsInfoRouter = t.router({
  postSubscriptionsInfo: t.procedure
    .input(
      type({
        event: type("'documents'").describe('The type of event that is subscribed to.'),
        'documentId?': type('string').describe(
          'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'The subscribed collection. Provide exactly one of documentId or collectionId.',
        ),
      }),
    )
    .output(type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
