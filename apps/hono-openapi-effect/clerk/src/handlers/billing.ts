import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ExtendFreeTrialRequestSchema,
  PriceTransitionRequestSchema,
  ApplyCommerceDiscountRequestSchema,
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  ConflictResponse,
  CommerceSubscriptionItemResponse,
  CommercePriceTransitionResponse,
  CommerceDiscountRedemptionResponse,
} from '../components'

export const billingHandler = new Hono()
  .post(
    '/billing/subscription_items/:subscription_item_id/extend_free_trial',
    describeRoute({
      operationId: 'ExtendBillingSubscriptionItemFreeTrial',
      tags: ['Billing'],
      summary: 'Extend free trial for a subscription item',
      description:
        'Extends the free trial period for a specific subscription item to the specified timestamp.\nThe subscription item must be currently in a free trial period, and the plan must support free trials.\nThe timestamp must be in the future and not more than 365 days from the end of the current trial period\nThis operation is idempotent - repeated requests with the same timestamp will not change the trial period.',
      responses: {
        '200': CommerceSubscriptionItemResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ExtendFreeTrialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/price_transition',
    describeRoute({
      operationId: 'CreateBillingPriceTransition',
      tags: ['Billing'],
      summary: 'Create a price transition for a subscription item',
      description:
        'Creates a price transition for the specified subscription item.\nThis may create an upcoming subscription item or activate immediately depending on plan and payer rules.',
      responses: {
        '200': CommercePriceTransitionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PriceTransitionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/billing/subscription_items/:subscription_item_id/discounts',
    describeRoute({
      operationId: 'ApplyBillingSubscriptionItemDiscount',
      tags: ['Billing'],
      summary: 'Apply a discount to a subscription item',
      description:
        'Applies an existing discount to a subscription item.\nManual application is an override path: self-serve distribution rules are not enforced.\nAt most one active discount is allowed per subscription item; applying a different\ndiscount replaces the currently active one. Re-applying the same active discount returns a conflict.',
      responses: {
        '200': CommerceDiscountRedemptionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscription_item_id: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ApplyCommerceDiscountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billing/subscription_items/:subscription_item_id/discounts/:discount_id',
    describeRoute({
      operationId: 'RemoveBillingSubscriptionItemDiscount',
      tags: ['Billing'],
      summary: 'Remove a discount from a subscription item',
      description:
        "Removes the active discount from a subscription item.\nThe discount_id must match the subscription item's currently active discount.",
      responses: {
        '200': CommerceDiscountRedemptionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_item_id: Schema.String, discount_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
