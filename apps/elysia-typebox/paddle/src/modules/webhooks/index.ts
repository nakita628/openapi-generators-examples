import { Elysia, t } from 'elysia'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .post('/webhooks/address.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addressCreatedHeaders,
    body: WebhooksModel.addressCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Addresses'],
      summary: 'address.created',
      description: 'Occurs when an address is created.',
      operationId: 'address-created',
      security: [{}],
    },
  })
  .post('/webhooks/address.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addressImportedHeaders,
    body: WebhooksModel.addressImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Addresses'],
      summary: 'address.imported',
      description: 'Occurs when an address is imported.',
      operationId: 'address-imported',
      security: [{}],
    },
  })
  .post('/webhooks/address.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.addressUpdatedHeaders,
    body: WebhooksModel.addressUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Addresses'],
      summary: 'address.updated',
      description: 'Occurs when an address is updated.',
      operationId: 'address-updated',
      security: [{}],
    },
  })
  .post('/webhooks/adjustment.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.adjustmentCreatedHeaders,
    body: WebhooksModel.adjustmentCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Adjustments'],
      summary: 'adjustment.created',
      description: 'Occurs when an adjustment is created.',
      operationId: 'adjustment-created',
      security: [{}],
    },
  })
  .post('/webhooks/adjustment.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.adjustmentUpdatedHeaders,
    body: WebhooksModel.adjustmentUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Adjustments'],
      summary: 'adjustment.updated',
      description:
        'Occurs when an adjustment is updated.\n\nThis only occurs for `refund` adjustments, which must be approved by Paddle and are created as `pending_approval`\ninitially. On review, they move to `approved` or `rejected` and `adjustment.updated` occurs.',
      operationId: 'adjustment-updated',
      security: [{}],
    },
  })
  .post('/webhooks/api_key_exposure.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.apiKeyExposureCreatedHeaders,
    body: WebhooksModel.apiKeyExposureCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'api_key_exposure.created',
      description: 'Occurs when an API key has been detected as exposed.',
      operationId: 'api_key_exposure-created',
      security: [{}],
    },
  })
  .post('/webhooks/api_key.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.apiKeyCreatedHeaders,
    body: WebhooksModel.apiKeyCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'api_key.created',
      description: 'Occurs when an API key is created.',
      operationId: 'api_key-created',
      security: [{}],
    },
  })
  .post('/webhooks/api_key.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.apiKeyUpdatedHeaders,
    body: WebhooksModel.apiKeyUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'api_key.updated',
      description: 'Occurs when an API key is updated.',
      operationId: 'api_key-updated',
      security: [{}],
    },
  })
  .post('/webhooks/api_key.expired', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.apiKeyExpiredHeaders,
    body: WebhooksModel.apiKeyExpiredBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'api_key.expired',
      description: 'Occurs when an API key has expired.',
      operationId: 'api_key-expired',
      security: [{}],
    },
  })
  .post('/webhooks/api_key.expiring', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.apiKeyExpiringHeaders,
    body: WebhooksModel.apiKeyExpiringBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'api_key.expiring',
      description: 'Occurs when an API key expires in 7 days.',
      operationId: 'api_key-expiring',
      security: [{}],
    },
  })
  .post('/webhooks/api_key.revoked', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.apiKeyRevokedHeaders,
    body: WebhooksModel.apiKeyRevokedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'api_key.revoked',
      description: 'Occurs when an API key has been revoked.',
      operationId: 'api_key-revoked',
      security: [{}],
    },
  })
  .post('/webhooks/business.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.businessCreatedHeaders,
    body: WebhooksModel.businessCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Businesses'],
      summary: 'business.created',
      description: 'Occurs when an business is created.',
      operationId: 'business-created',
      security: [{}],
    },
  })
  .post('/webhooks/business.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.businessImportedHeaders,
    body: WebhooksModel.businessImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Businesses'],
      summary: 'business.imported',
      description: 'Occurs when an business is imported.',
      operationId: 'business-imported',
      security: [{}],
    },
  })
  .post('/webhooks/business.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.businessUpdatedHeaders,
    body: WebhooksModel.businessUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Businesses'],
      summary: 'business.updated',
      description: 'Occurs when an business is updated.',
      operationId: 'business-updated',
      security: [{}],
    },
  })
  .post('/webhooks/client_token.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.clientTokenCreatedHeaders,
    body: WebhooksModel.clientTokenCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Client tokens'],
      summary: 'client_token.created',
      description: 'Occurs when a client-side token is created.',
      operationId: 'client_token-created',
      security: [{}],
    },
  })
  .post('/webhooks/client_token.revoked', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.clientTokenRevokedHeaders,
    body: WebhooksModel.clientTokenRevokedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Client tokens'],
      summary: 'client_token.revoked',
      description: 'Occurs when a client-side token is revoked.',
      operationId: 'client_token-revoked',
      security: [{}],
    },
  })
  .post('/webhooks/client_token.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.clientTokenUpdatedHeaders,
    body: WebhooksModel.clientTokenUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Client tokens'],
      summary: 'client_token.updated',
      description: 'Occurs when a client-side token is updated.',
      operationId: 'client_token-updated',
      security: [{}],
    },
  })
  .post('/webhooks/customer.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerCreatedHeaders,
    body: WebhooksModel.customerCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'customer.created',
      description: 'Occurs when an customer is created.',
      operationId: 'customer-created',
      security: [{}],
    },
  })
  .post('/webhooks/customer.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerImportedHeaders,
    body: WebhooksModel.customerImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'customer.imported',
      description: 'Occurs when an customer is imported.',
      operationId: 'customer-imported',
      security: [{}],
    },
  })
  .post('/webhooks/customer.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.customerUpdatedHeaders,
    body: WebhooksModel.customerUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Customers'],
      summary: 'customer.updated',
      description: 'Occurs when an customer is updated.',
      operationId: 'customer-updated',
      security: [{}],
    },
  })
  .post('/webhooks/discount_group.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.discountGroupCreatedHeaders,
    body: WebhooksModel.discountGroupCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Discount groups'],
      summary: 'discount_group.created',
      description:
        'Occurs when a discount group is created.\n\nPayload includes the complete discount_group entity.',
      operationId: 'discount_group-created',
      security: [{}],
    },
  })
  .post('/webhooks/discount_group.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.discountGroupUpdatedHeaders,
    body: WebhooksModel.discountGroupUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Discount groups'],
      summary: 'discount_group.updated',
      description: 'Occurs when a discount group is updated.',
      operationId: 'discount_group-updated',
      security: [{}],
    },
  })
  .post('/webhooks/discount.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.discountCreatedHeaders,
    body: WebhooksModel.discountCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Discounts'],
      summary: 'discount.created',
      description:
        "Occurs when a discount is created.\n\nPayload includes the complete discount entity, except `times_used`. This field changes frequently, so isn't included in payloads. [Get a discount using the API](https://developer.paddle.com/api-reference/discounts/get-discount) to see the latest value.",
      operationId: 'discount-created',
      security: [{}],
    },
  })
  .post('/webhooks/discount.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.discountImportedHeaders,
    body: WebhooksModel.discountImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Discounts'],
      summary: 'discount.imported',
      description:
        "Occurs when a discount is imported.\n\nPayload includes the complete discount entity, except `times_used`. This field changes frequently, so isn't included in payloads. [Get a discount using the API](https://developer.paddle.com/api-reference/discounts/get-discount) to see the latest value.",
      operationId: 'discount-imported',
      security: [{}],
    },
  })
  .post('/webhooks/discount.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.discountUpdatedHeaders,
    body: WebhooksModel.discountUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Discounts'],
      summary: 'discount.updated',
      description:
        "Occurs when a discount is updated.\n\nPayload includes the complete discount entity, except `times_used`. This field changes frequently, so isn't included in payloads. [Get a discount using the API](https://developer.paddle.com/api-reference/discounts/get-discount) to see the latest value.",
      operationId: 'discount-updated',
      security: [{}],
    },
  })
  .post('/webhooks/payment_method.saved', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentMethodSavedHeaders,
    body: WebhooksModel.paymentMethodSavedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment methods'],
      summary: 'payment_method.saved',
      description: 'Occurs when a payment method is saved.',
      operationId: 'payment_method-saved',
      security: [{}],
    },
  })
  .post('/webhooks/payment_method.deleted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.paymentMethodDeletedHeaders,
    body: WebhooksModel.paymentMethodDeletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payment methods'],
      summary: 'payment_method.deleted',
      description: 'Occurs when a payment method is deleted.',
      operationId: 'payment_method-deleted',
      security: [{}],
    },
  })
  .post('/webhooks/payout.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.payoutCreatedHeaders,
    body: WebhooksModel.payoutCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payouts'],
      summary: 'payout.created',
      description: 'Occurs when a payout is initiated by Paddle.',
      operationId: 'payout-created',
      security: [{}],
    },
  })
  .post('/webhooks/payout.paid', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.payoutPaidHeaders,
    body: WebhooksModel.payoutPaidBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Payouts'],
      summary: 'payout.paid',
      description:
        'Occurs when a payout is paid. This is usually the working day before the funds credit your account.',
      operationId: 'payout-paid',
      security: [{}],
    },
  })
  .post('/webhooks/price.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.priceCreatedHeaders,
    body: WebhooksModel.priceCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices'],
      summary: 'price.created',
      description:
        'Occurs when a price is created.\n\n`created_at` and `updated_at` may be `null` in events that occurred before this field was added to price entities.',
      operationId: 'price-created',
      security: [{}],
    },
  })
  .post('/webhooks/price.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.priceImportedHeaders,
    body: WebhooksModel.priceImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices'],
      summary: 'price.imported',
      description:
        'Occurs when a price is imported.\n\n`created_at` and `updated_at` may be `null` in events that occurred before this field was added to price entities.',
      operationId: 'price-imported',
      security: [{}],
    },
  })
  .post('/webhooks/price.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.priceUpdatedHeaders,
    body: WebhooksModel.priceUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Prices'],
      summary: 'price.updated',
      description:
        'Occurs when a price is updated.\n\n`created_at` and `updated_at` may be `null` in events that occurred before this field was added to price entities.',
      operationId: 'price-updated',
      security: [{}],
    },
  })
  .post('/webhooks/product.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.productCreatedHeaders,
    body: WebhooksModel.productCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'product.created',
      description:
        'Occurs when a product is created.\n\n`updated_at` may be `null` in events that occurred before this field was added to product entities.',
      operationId: 'product-created',
      security: [{}],
    },
  })
  .post('/webhooks/product.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.productImportedHeaders,
    body: WebhooksModel.productImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'product.imported',
      description:
        'Occurs when a product is imported.\n\n`updated_at` may be `null` in events that occurred before this field was added to product entities.',
      operationId: 'product-imported',
      security: [{}],
    },
  })
  .post('/webhooks/product.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.productUpdatedHeaders,
    body: WebhooksModel.productUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Products'],
      summary: 'product.updated',
      description:
        'Occurs when a product is updated.\n\n`updated_at` may be `null` in events that occurred before this field was added to product entities.',
      operationId: 'product-updated',
      security: [{}],
    },
  })
  .post('/webhooks/report.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.reportCreatedHeaders,
    body: WebhooksModel.reportCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'report.created',
      description: 'Occurs when an report is created.',
      operationId: 'report-created',
      security: [{}],
    },
  })
  .post('/webhooks/report.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.reportUpdatedHeaders,
    body: WebhooksModel.reportUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'report.updated',
      description: 'Occurs when an report is updated.',
      operationId: 'report-updated',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.activated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionActivatedHeaders,
    body: WebhooksModel.subscriptionActivatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.activated',
      description:
        "Occurs when a subscription becomes active. Its `status` field changes to `active`.\n\nThis means any trial period has elapsed and Paddle has successfully billed the customer.\n\nPayload includes the complete subscription entity, except `management_urls` .Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-activated',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.canceled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionCanceledHeaders,
    body: WebhooksModel.subscriptionCanceledBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.canceled',
      description:
        "Occurs when a subscription is canceled. Its `status` field changes to `canceled`.\n\nIf you choose to cancel a subscription immediately, the subscription status changes to `canceled` and `subscription.canceled` occurs.\n\nIf you choose to cancel a subscription on the next billing period, Paddle creates a scheduled change to say the subscription should be canceled on the next billing date. [`subscription.updated`](https://developer.paddle.com/webhooks/subscriptions/subscription-updated) occurs at this point. On the next billing date, the subscription status changes to `canceled` and `subscription.canceled` occurs.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-canceled',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionCreatedHeaders,
    body: WebhooksModel.subscriptionCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.created',
      description:
        "Occurs when a subscription is created. Paddle automatically creates subscriptions for recurring items when automatically-collected transactions are `completed`, or when manually-collected transactions are `billed`.\n\n[`subscription.trialing`](/webhooks/subscriptions/subscription-trialing) or [`subscription.activated`](/webhooks/subscriptions/subscription-activated) typically follow.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](/api-reference/subscriptions/get-subscription) to get management links for a subscription.\n\nIt also includes a `transaction_id` field, which contains the Paddle ID of the completed or billed transaction that caused Paddle to create this subscription. You can use this match the created subscription with related transaction events [as part of provisioning](/build/subscriptions/provision-access-webhooks). Other subscription events don't include this field, and it is not returned by the API when working with subscription entities.",
      operationId: 'subscription-created',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.imported', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionImportedHeaders,
    body: WebhooksModel.subscriptionImportedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.imported',
      description:
        "Occurs when a subscription is imported.\n\n[`subscription.trialing`](https://developer.paddle.com/webhooks/subscriptions/subscription-trialing) or [`subscription.activated`](https://developer.paddle.com/webhooks/subscriptions/subscription-activated) typically follow.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-imported',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.past_due', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionPastDueHeaders,
    body: WebhooksModel.subscriptionPastDueBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.past_due',
      description:
        "Occurs when a subscription has an unpaid transaction. Its `status` changes to `past_due`.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-past_due',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.paused', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionPausedHeaders,
    body: WebhooksModel.subscriptionPausedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.paused',
      description:
        "Occurs when a subscription is paused. Its `status` field changes to `paused`.\n\nIf you choose to pause a subscription immediately, the subscription status changes to `paused` and `subscription.paused` occurs.\n\nIf you choose to pause a subscription on the next billing period, Paddle creates a scheduled change to say the subscription should be paused on the next billing date. [`subscription.updated`](https://developer.paddle.com/webhooks/subscriptions/subscription-updated) occurs at this point. On the next billing date, the subscription status changes to `paused` and `subscription.paused` occurs.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-paused',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.resumed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionResumedHeaders,
    body: WebhooksModel.subscriptionResumedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.resumed',
      description:
        "Occurs when a subscription is resumed after being paused. Its status field changes to `active`.\n\nWhen resumed, Paddle bills for the subscription immediately. [`transaction.created`](https://developer.paddle.com/webhooks/transactions/transaction-created) and other transaction events occur, depending on the collection mode.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-resumed',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.trialing', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionTrialingHeaders,
    body: WebhooksModel.subscriptionTrialingBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.trialing',
      description:
        "Occurs when a subscription enters trial period.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-trialing',
      security: [{}],
    },
  })
  .post('/webhooks/subscription.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.subscriptionUpdatedHeaders,
    body: WebhooksModel.subscriptionUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subscriptions'],
      summary: 'subscription.updated',
      description:
        "Occurs when a subscription is updated.\n\nPayload includes the complete subscription entity, except `management_urls`. Subscription management links are temporary, so they're not included. [Get a subscription using the API](https://developer.paddle.com/api-reference/subscriptions/get-subscription) to get management links for a subscription.",
      operationId: 'subscription-updated',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.billed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionBilledHeaders,
    body: WebhooksModel.transactionBilledBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.billed',
      description:
        "Occurs when a transaction is billed. Its `status` field changes to `billed` and `billed_at` is populated.\n\nMarking a transaction as billed is typically used when working with manually-collected transactions to issue an\ninvoice. It's not typically part of checkout workflows, where collection mode is automatic.\n\nTransactions are marked as billed when:\n\n* You update its status to `billed` using the API.\n* You send an invoice (a manually-collected transaction) using the Paddle dashboard.\n\nBilled transactions get an invoice number. They're considered legal records, so they can't be deleted or updated, only canceled.\n\n[`transaction.updated`](https://developer.paddle.com/webhooks/transactions/transaction-updated) events occur immediately after to add:\n\n* `invoice_number`, and `invoice_id` if not already present.\n* If manually-collected, the newly created `subscription_id` for any recurring items.",
      operationId: 'transaction-billed',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.canceled', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionCanceledHeaders,
    body: WebhooksModel.transactionCanceledBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.canceled',
      description:
        "Occurs when a transaction is canceled. Its `status` field changes to `canceled`.\n\nMarking a transaction as canceled is typically used when working with manually-collected transactions to say that an\ninvoice was created in error. It's not typically part of checkout workflows, where collection mode is automatic.\n\nTransactions are marked as canceled when:\n\n* You update its status to `canceled` using the API.\n* You cancel an invoice (a manually-collected transaction) using the Paddle dashboard.",
      operationId: 'transaction-canceled',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.completed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionCompletedHeaders,
    body: WebhooksModel.transactionCompletedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.completed',
      description:
        "Occurs when a transaction is completed. Its status field changes to `completed`.\n\nTransactions move to completed after they're `paid`. After a transaction is paid, Paddle starts completed transaction processing. This involves:\n\n* Logging details of the successful payment against `transaction.payments[]`.\n* Adding information about fees, earnings, and totals for payouts to the transaction entity.\n* For automatically-collected transactions, creating a subscription for any recurring items and adding the related `subscription_id` to the transaction entity.\n* For automatically-collected transactions, adding an `invoice_number` and `invoice_id` to the transaction entity.\n\n[`transaction.updated`](https://developer.paddle.com/webhooks/transactions/transaction-updated) occurs as Paddle updates a paid transaction.\n\nWhen all processing is completed, a transaction is marked as completed and `transaction.completed` occurs.",
      operationId: 'transaction-completed',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.created', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionCreatedHeaders,
    body: WebhooksModel.transactionCreatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.created',
      description:
        'Occurs when a transaction is created. Paddle creates a transaction when:\n\n* Customers open checkout.\n* You create an invoice in the Paddle dashboard.\n\nYou may also create a transaction using the API:\n\n* Create a manually-collected transaction to create and send an invoice.\n* Create an automatically-collected transaction and pass to a checkout to collect for payment.\n\nWhere a transaction has `items`, `customer_id`, and `address_id`,\n[`transaction.ready`](https://developer.paddle.com/webhooks/transactions/transaction-ready) occurs immediately after.',
      operationId: 'transaction-created',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.paid', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionPaidHeaders,
    body: WebhooksModel.transactionPaidBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.paid',
      description:
        "Occurs when a transaction is paid. Its status field changes to `paid`.\n\nTransactions are paid when payment has been captured successfully, but Paddle hasn't yet fully processed the transaction internally.\n\nFor example:\n\n* Payout totals may not be present.\n* Automatically-collected transactions for recurring items might not yet have a `subscription_id`.\n* Automatically-collected transactions might not yet have an `invoice_number`.\n\nTransactions move to `completed` and [`transaction.completed`](https://developer.paddle.com/webhooks/transactions/transaction-completed) occurs when they're fully processed.",
      operationId: 'transaction-paid',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.past_due', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionPastDueHeaders,
    body: WebhooksModel.transactionPastDueBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.past_due',
      description:
        'Occurs when a transaction becomes past due. Its `status` field changes to `past_due`.\n\n* Automatically-collected transactions for subscription renewals become past due when a payment attempt fails.\n* Manually-collected transactions become past due when no payment has been received 24 hours after their due date. The due date is when the invoice was issued plus its payment terms.\n\nThe status against the related subscription for a transaction also changes to `past_due`, and\n[`subscription.past_due`](https://developer.paddle.com/webhooks/subscriptions/subscription-past-due) occurs.',
      operationId: 'transaction-past_due',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.payment_failed', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionPaymentFailedHeaders,
    body: WebhooksModel.transactionPaymentFailedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.payment_failed',
      description:
        'Occurs when a payment fails for a transaction. The `payments` array is updated with details of the payment attempt.\n\nTypically happens for automatically-collected transactions, but may occur for manually-collected transactions\n(invoices) where a customer pays using Paddle Checkout and their payment is declined.\n\nIf related to a subscription renewal:\n\n* The transaction status changes to `past_due` and [`transaction.past_due`](https://developer.paddle.com/webhooks/transactions/transaction-past-due)\noccurs.\n* The related subscription status changes to `past_due` and\n[`subscription.past_due`](https://developer.paddle.com/webhooks/subscriptions/subscription-past-due) occurs.\n\nManually-collected transactions are marked as `past_due` 24 hours after their due date, if no payment has been received.',
      operationId: 'transaction-payment_failed',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.ready', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionReadyHeaders,
    body: WebhooksModel.transactionReadyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.ready',
      description:
        'Occurs when a transaction is ready to be billed. Its `status` field changes to `ready`.\n\nTransactions are ready when they have all the required fields against them to be transitioned to `billed` or\n`completed`. This includes `items`, `customer_id`, and `address_id`. Paddle automatically marks transactions as\n`ready` when these fields are present.\n\nWhen working with manually-collected transactions (invoices), [`transaction.updated`](https://developer.paddle.com/webhooks/transactions/transaction-updated)\nmay occur immediately after to add `invoice_id` and `adjusted_totals`.',
      operationId: 'transaction-ready',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.revised', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionRevisedHeaders,
    body: WebhooksModel.transactionRevisedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.revised',
      description: 'Occurs when a transaction is revised.',
      operationId: 'transaction-revised',
      security: [{}],
    },
  })
  .post('/webhooks/transaction.updated', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: WebhooksModel.transactionUpdatedHeaders,
    body: WebhooksModel.transactionUpdatedBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transactions'],
      summary: 'transaction.updated',
      description:
        'Occurs when a transaction is updated.\n\nSpecific events occur for status changes. `transaction.updated` may also occur after a status change events to add\nadditional fields to the transaction after Paddle has completed internal processing for a transaction.\n\nFor example, [`transaction.billed`](https://developer.paddle.com/webhooks/transactions/transaction-billed) occurs when a transaction status\nchanges to `billed`. `transaction.updated` occurs immediately after to add an `invoice_number`.',
      operationId: 'transaction-updated',
      security: [{}],
    },
  })
