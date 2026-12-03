import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ExtendFreeTrialRequestSchema,
  PriceTransitionRequestSchema,
  ApplyCommerceDiscountRequestSchema,
} from '../components'

export const billingHandler = new Hono()
  .post(
    '/billing/subscription_items/:subscription_item_id/extend_free_trial',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ExtendFreeTrialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/price_transition',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PriceTransitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/discounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplyCommerceDiscountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing/subscription_items/:subscription_item_id/discounts/:discount_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_item_id: Schema.String, discount_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
