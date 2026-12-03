import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ExtendFreeTrialRequestSchema,
  PriceTransitionRequestSchema,
  ApplyCommerceDiscountRequestSchema,
} from '../components'

export const billingHandler = new Hono()
  .post(
    '/billing/subscription_items/:subscription_item_id/extend_free_trial',
    tbValidator('param', Type.Object({ subscription_item_id: Type.String() })),
    tbValidator('json', ExtendFreeTrialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/price_transition',
    tbValidator('param', Type.Object({ subscription_item_id: Type.String() })),
    tbValidator('json', PriceTransitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/discounts',
    tbValidator('param', Type.Object({ subscription_item_id: Type.String() })),
    tbValidator('json', ApplyCommerceDiscountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing/subscription_items/:subscription_item_id/discounts/:discount_id',
    tbValidator(
      'param',
      Type.Object({ subscription_item_id: Type.String(), discount_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
