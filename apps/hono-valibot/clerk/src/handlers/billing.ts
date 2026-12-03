import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ExtendFreeTrialRequestSchema,
  PriceTransitionRequestSchema,
  ApplyCommerceDiscountRequestSchema,
} from '../components'

export const billingHandler = new Hono()
  .post(
    '/billing/subscription_items/:subscription_item_id/extend_free_trial',
    sValidator('param', v.object({ subscription_item_id: v.string() })),
    sValidator('json', ExtendFreeTrialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/price_transition',
    sValidator('param', v.object({ subscription_item_id: v.string() })),
    sValidator('json', PriceTransitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/discounts',
    sValidator('param', v.object({ subscription_item_id: v.string() })),
    sValidator('json', ApplyCommerceDiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing/subscription_items/:subscription_item_id/discounts/:discount_id',
    sValidator('param', v.object({ subscription_item_id: v.string(), discount_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
