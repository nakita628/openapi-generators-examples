import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const subscriptionsListRouter = t.router({
  postSubscriptionsList: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          event: type("'documents'").describe('The type of event that is subscribed to.'),
          'documentId?': type('string').describe(
            'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          ),
          'collectionId?': type('string.uuid').describe(
            'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(SubscriptionSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
