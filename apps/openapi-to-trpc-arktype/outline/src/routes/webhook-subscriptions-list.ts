import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema, WebhookSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsListRouter = t.router({
  postWebhookSubscriptionsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({
          'query?': type('string').describe(
            'Search query to filter webhook subscriptions by name.',
          ),
        }),
      ),
    )
    .output(
      type({ 'data?': type(WebhookSubscriptionSchema).array(), 'pagination?': PaginationSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
