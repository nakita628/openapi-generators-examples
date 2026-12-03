import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponseSubscriptionResponseSchema,
  SettingsResponseSchema,
  SubscriptionBatchUpdateRequestSchema,
  SubscriptionListResponseSchema,
  SubscriptionResponseSchema,
  ThrottlingSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const appWebhooksRouter = t.router({
  getAppWebhooks202609AppIdSettings: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppWebhooks202609AppIdSettings: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        targetUrl: type('string').describe(
          'The URL to which webhook events will be sent. It is a string.',
        ),
        throttling: ThrottlingSettingsSchema,
      }),
    )
    .output(SettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSettings: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(type({ appId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SubscriptionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptions: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        active: type('boolean').describe(
          'A boolean indicating whether the subscription is active.',
        ),
        eventType: type
          .enumerated(
            'company.associationChange',
            'company.creation',
            'company.deletion',
            'company.merge',
            'company.propertyChange',
            'company.restore',
            'contact.associationChange',
            'contact.creation',
            'contact.deletion',
            'contact.merge',
            'contact.privacyDeletion',
            'contact.propertyChange',
            'contact.restore',
            'conversation.creation',
            'conversation.deletion',
            'conversation.newMessage',
            'conversation.privacyDeletion',
            'conversation.propertyChange',
            'deal.associationChange',
            'deal.creation',
            'deal.deletion',
            'deal.merge',
            'deal.propertyChange',
            'deal.restore',
            'event.completed',
            'line_item.associationChange',
            'line_item.creation',
            'line_item.deletion',
            'line_item.merge',
            'line_item.propertyChange',
            'line_item.restore',
            'object.associationChange',
            'object.creation',
            'object.deletion',
            'object.merge',
            'object.propertyChange',
            'object.restore',
            'product.creation',
            'product.deletion',
            'product.merge',
            'product.propertyChange',
            'product.restore',
            'ticket.associationChange',
            'ticket.creation',
            'ticket.deletion',
            'ticket.merge',
            'ticket.propertyChange',
            'ticket.restore',
          )
          .describe(
            'A string representing the type of event to subscribe to. Valid values include various property changes, creations, deletions, merges, restorations, association changes, and event completions.',
          ),
        'eventTypeName?': type('string').describe(
          'A string providing a human-readable name for the event type.',
        ),
        'objectTypeId?': type('string').describe(
          'A string representing the ID of the object type associated with the subscription.',
        ),
        'propertyName?': type('string').describe(
          'A string indicating the specific property name related to the event type, if applicable.',
        ),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppWebhooks202609AppIdSubscriptionsBatchUpdate: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        inputs: type(SubscriptionBatchUpdateRequestSchema)
          .array()
          .describe(
            'An array of SubscriptionBatchUpdateRequest objects, each representing a subscription to be updated. This property is required.',
          ),
      }),
    )
    .output(BatchResponseSubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subscriptionId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subscriptionId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppWebhooks202609AppIdSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        appId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        subscriptionId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'active?': type('boolean').describe(
          'A boolean indicating whether the subscription is active. If true, the subscription is active; if false, it is inactive.',
        ),
        'enabled?': 'boolean',
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
