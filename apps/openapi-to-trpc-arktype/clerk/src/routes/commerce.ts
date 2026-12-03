import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommerceSubscriptionItemSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePlans: t.procedure
    .input(
      type({
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'payer_type?': "'user' | 'org'",
      }),
    )
    .output(PaginatedCommercePlanResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommerceSubscriptionItems: t.procedure
    .input(
      type({
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'status?': "'active' | 'ended' | 'past_due' | 'upcoming' | 'free_trial'",
        'payer_type?': "'user' | 'org'",
        'plan_id?': 'string',
        'include_free?': 'boolean',
        'query?': 'string',
        'user_id?': 'string',
        'organization_id?': 'string',
      }),
    )
    .output(PaginatedCommerceSubscriptionItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommerceSubscriptionItemsSubscriptionItemId: t.procedure
    .input(type({ subscription_item_id: 'string', 'end_now?': 'boolean' }))
    .output(CommerceSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
