import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsCreateRouter = t.router({
  postSubscriptionsCreate: t.procedure
    .input(
      type({
        event: type("'documents'").describe('The type of event to subscribe to.'),
        'documentId?': type('string').describe(
          'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
        ),
      }),
    )
    .output(type({ 'data?': SubscriptionSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
