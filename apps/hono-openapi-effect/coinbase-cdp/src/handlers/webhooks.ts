import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OnchainActivityDetectedEventSchema,
  WalletActivityDetectedEventSchema,
  WalletActivityMultiEventSchema,
  WalletTransactionCreatedEventSchema,
  WalletTransactionSignedEventSchema,
  WalletTransactionBroadcastEventSchema,
  WalletTransactionReplacedEventSchema,
  WalletTransactionPendingEventSchema,
  WalletTransactionConfirmedEventSchema,
  WalletTransactionFailedEventSchema,
  WalletDelegationCreatedEventSchema,
  WalletDelegationRevokedEventSchema,
  WalletTypedDataSignedEventSchema,
  WalletMessageSignedEventSchema,
  WalletHashSignedEventSchema,
  PaymentsTransfersQuotedEventSchema,
  PaymentsTransfersProcessingEventSchema,
  PaymentsTransfersCompletedEventSchema,
  PaymentsTransfersFailedEventSchema,
  PaymentsTransfersExpiredEventSchema,
  PaymentsTransfersTravelRuleIncompleteEventSchema,
  PaymentsTransfersTravelRuleCompletedEventSchema,
  PaymentsDepositDestinationsInitiatedEventSchema,
  PaymentsDepositDestinationsActivatedEventSchema,
  PaymentsDepositDestinationsDeactivatedEventSchema,
  OnrampTransactionCreatedEventSchema,
  OnrampTransactionUpdatedEventSchema,
  OnrampTransactionSuccessEventSchema,
  OnrampTransactionFailedEventSchema,
  OfframpTransactionCreatedEventSchema,
  OfframpTransactionUpdatedEventSchema,
  OfframpTransactionSuccessEventSchema,
  OfframpTransactionFailedEventSchema,
  AcceptancePaymentSessionCreatedEventSchema,
  AcceptancePaymentSessionCanceledEventSchema,
  AcceptancePaymentSessionAuthorizationPendingEventSchema,
  AcceptancePaymentSessionAuthorizationSucceededEventSchema,
  AcceptancePaymentSessionAuthorizationFailedEventSchema,
  AcceptancePaymentSessionCapturePendingEventSchema,
  AcceptancePaymentSessionCaptureSucceededEventSchema,
  AcceptancePaymentSessionCaptureFailedEventSchema,
  AcceptancePaymentSessionRefundPendingEventSchema,
  AcceptancePaymentSessionRefundSucceededEventSchema,
  AcceptancePaymentSessionRefundFailedEventSchema,
  AcceptancePaymentSessionVoidPendingEventSchema,
  AcceptancePaymentSessionVoidSucceededEventSchema,
  AcceptancePaymentSessionVoidFailedEventSchema,
  AcceptanceMandateCreatedEventSchema,
  AcceptanceMandateCanceledEventSchema,
  AcceptanceMandateApprovalInitiatedEventSchema,
  AcceptanceMandateApprovalSucceededEventSchema,
  AcceptanceMandateApprovalFailedEventSchema,
  AcceptanceMandateRevocationInitiatedEventSchema,
  AcceptanceMandateRevocationSucceededEventSchema,
  AcceptanceMandateRevocationFailedEventSchema,
  AcceptanceDisbursementPendingEventSchema,
  AcceptanceDisbursementSucceededEventSchema,
  AcceptanceDisbursementFailedEventSchema,
  AcceptanceTopUpLinkCreatedEventSchema,
  AcceptanceTopUpLinkFundsAddedEventSchema,
  HealthStatusUpdatedEventSchema,
  HealthMaintenanceScheduledEventSchema,
  HealthMaintenanceStartedEventSchema,
  HealthMaintenanceCompletedEventSchema,
  HealthMaintenanceCanceledEventSchema,
  CustomersCapabilityChangedEventSchema,
  CustomersCustomerDeletedEventSchema,
  CustomersRequirementChangedEventSchema,
} from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/onchainActivityDetected',
    describeRoute({
      summary: 'Onchain activity detected',
      description:
        'Triggered when onchain activity matching your subscription filters is detected. Your API will receive a POST request at the webhook URL you configured. Use `labels` on your webhook subscription to filter which onchain events are delivered (see the Create Webhook Subscription endpoint for allowed labels).',
      operationId: 'onchainActivityDetectedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onchain Data'],
      responses: {
        '200': {
          description:
            'Webhook received and processed successfully. Return a 200 status code to acknowledge receipt. If your endpoint does not return a 2xx status code, the webhook will be retried with exponential backoff.',
        },
        '401': { description: 'Invalid signature. The webhook signature verification failed.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnchainActivityDetectedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletActivityDetected',
    describeRoute({
      summary: 'Wallet activity detected',
      description:
        'Triggered when the `wallet.activity.detected` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletActivityDetectedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onchain Data'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletActivityDetectedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletActivityMulti',
    describeRoute({
      summary: 'Wallet activity multi',
      description:
        'Triggered when the `wallet.activity.multi` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletActivityMultiWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onchain Data'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletActivityMultiEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionCreated',
    describeRoute({
      summary: 'Wallet transaction created',
      description:
        'Triggered when the `wallet.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionSigned',
    describeRoute({
      summary: 'Wallet transaction signed',
      description:
        'Triggered when the `wallet.transaction.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionSignedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionSignedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionBroadcast',
    describeRoute({
      summary: 'Wallet transaction broadcast',
      description:
        'Triggered when the `wallet.transaction.broadcast` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionBroadcastWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionBroadcastEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionReplaced',
    describeRoute({
      summary: 'Wallet transaction replaced',
      description:
        'Triggered when the `wallet.transaction.replaced` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionReplacedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionReplacedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionPending',
    describeRoute({
      summary: 'Wallet transaction pending',
      description:
        'Triggered when the `wallet.transaction.pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionPendingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionPendingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionConfirmed',
    describeRoute({
      summary: 'Wallet transaction confirmed',
      description:
        'Triggered when the `wallet.transaction.confirmed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionConfirmedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionConfirmedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTransactionFailed',
    describeRoute({
      summary: 'Wallet transaction failed',
      description:
        'Triggered when the `wallet.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTransactionFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTransactionFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletDelegationCreated',
    describeRoute({
      summary: 'Wallet delegation created',
      description:
        'Triggered when the `wallet.delegation.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletDelegationCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletDelegationCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletDelegationRevoked',
    describeRoute({
      summary: 'Wallet delegation revoked',
      description:
        'Triggered when the `wallet.delegation.revoked` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletDelegationRevokedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletDelegationRevokedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletTypedDataSigned',
    describeRoute({
      summary: 'Wallet typed data signed',
      description:
        'Triggered when the `wallet.typed_data.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletTypedDataSignedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletTypedDataSignedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletMessageSigned',
    describeRoute({
      summary: 'Wallet message signed',
      description:
        'Triggered when the `wallet.message.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletMessageSignedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletMessageSignedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/walletHashSigned',
    describeRoute({
      summary: 'Wallet hash signed',
      description:
        'Triggered when the `wallet.hash.signed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'walletHashSignedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Wallet Webhooks'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WalletHashSignedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersQuoted',
    describeRoute({
      summary: 'Payments transfers quoted',
      description:
        'Triggered when the `payments.transfers.quoted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersQuotedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersQuotedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersProcessing',
    describeRoute({
      summary: 'Payments transfers processing',
      description:
        'Triggered when the `payments.transfers.processing` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersProcessingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersProcessingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersCompleted',
    describeRoute({
      summary: 'Payments transfers completed',
      description:
        'Triggered when the `payments.transfers.completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersCompletedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersCompletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersFailed',
    describeRoute({
      summary: 'Payments transfers failed',
      description:
        'Triggered when the `payments.transfers.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersExpired',
    describeRoute({
      summary: 'Payments transfers expired',
      description:
        'Triggered when the `payments.transfers.expired` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersExpiredWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersExpiredEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersTravelRuleIncomplete',
    describeRoute({
      summary: 'Payments transfers travel rule incomplete',
      description:
        'Triggered when the `payments.transfers.travel_rule_incomplete` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersTravelRuleIncompleteWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersTravelRuleIncompleteEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsTransfersTravelRuleCompleted',
    describeRoute({
      summary: 'Payments transfers travel rule completed',
      description:
        'Triggered when the `payments.transfers.travel_rule_completed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'paymentsTransfersTravelRuleCompletedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Transfers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsTransfersTravelRuleCompletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsDepositDestinationsInitiated',
    describeRoute({
      summary: 'Deposit destination initiated',
      description:
        'Emitted when a user requests a deposit destination and CDP initiates its creation with the crypto network or banking partner. The destination is not ready to receive funds until it is activated.',
      operationId: 'paymentsDepositDestinationsInitiatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Deposit Destinations'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsDepositDestinationsInitiatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsDepositDestinationsActivated',
    describeRoute({
      summary: 'Deposit destination activated',
      description:
        'Emitted when the deposit destination is active and ready to use. Funds can be sent to this destination after this event.',
      operationId: 'paymentsDepositDestinationsActivatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Deposit Destinations'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsDepositDestinationsActivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentsDepositDestinationsDeactivated',
    describeRoute({
      summary: 'Deposit destination deactivated',
      description:
        'Emitted when a deposit destination is no longer viable for use. Do not send funds to it after this event.',
      operationId: 'paymentsDepositDestinationsDeactivatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Deposit Destinations'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentsDepositDestinationsDeactivatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/onrampTransactionCreated',
    describeRoute({
      summary: 'Onramp transaction created',
      description:
        'Triggered when the `onramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnrampTransactionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/onrampTransactionUpdated',
    describeRoute({
      summary: 'Onramp transaction updated',
      description:
        'Triggered when the `onramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionUpdatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnrampTransactionUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/onrampTransactionSuccess',
    describeRoute({
      summary: 'Onramp transaction succeeded',
      description:
        'Triggered when the `onramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionSuccessWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnrampTransactionSuccessEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/onrampTransactionFailed',
    describeRoute({
      summary: 'Onramp transaction failed',
      description:
        'Triggered when the `onramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'onrampTransactionFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OnrampTransactionFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offrampTransactionCreated',
    describeRoute({
      summary: 'Offramp transaction created',
      description:
        'Triggered when the `offramp.transaction.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OfframpTransactionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offrampTransactionUpdated',
    describeRoute({
      summary: 'Offramp transaction updated',
      description:
        'Triggered when the `offramp.transaction.updated` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionUpdatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OfframpTransactionUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offrampTransactionSuccess',
    describeRoute({
      summary: 'Offramp transaction succeeded',
      description:
        'Triggered when the `offramp.transaction.success` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionSuccessWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OfframpTransactionSuccessEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/offrampTransactionFailed',
    describeRoute({
      summary: 'Offramp transaction failed',
      description:
        'Triggered when the `offramp.transaction.failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'offrampTransactionFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Onramp'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OfframpTransactionFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionCreated',
    describeRoute({
      summary: 'Payment session created',
      description:
        'Triggered when the `acceptance.payment_session.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionCanceled',
    describeRoute({
      summary: 'Payment session canceled',
      description:
        'Triggered when the `acceptance.payment_session.canceled` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCanceledWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionCanceledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionAuthorizationPending',
    describeRoute({
      summary: 'Payment session authorization pending',
      description:
        'Triggered when the `acceptance.payment_session.authorization_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionAuthorizationPendingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AcceptancePaymentSessionAuthorizationPendingEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionAuthorizationSucceeded',
    describeRoute({
      summary: 'Payment session authorization succeeded',
      description:
        'Triggered when the `acceptance.payment_session.authorization_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionAuthorizationSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AcceptancePaymentSessionAuthorizationSucceededEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionAuthorizationFailed',
    describeRoute({
      summary: 'Payment session authorization failed',
      description:
        'Triggered when the `acceptance.payment_session.authorization_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionAuthorizationFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AcceptancePaymentSessionAuthorizationFailedEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionCapturePending',
    describeRoute({
      summary: 'Payment session capture pending',
      description:
        'Triggered when the `acceptance.payment_session.capture_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCapturePendingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionCapturePendingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionCaptureSucceeded',
    describeRoute({
      summary: 'Payment session capture succeeded',
      description:
        'Triggered when the `acceptance.payment_session.capture_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCaptureSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AcceptancePaymentSessionCaptureSucceededEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionCaptureFailed',
    describeRoute({
      summary: 'Payment session capture failed',
      description:
        'Triggered when the `acceptance.payment_session.capture_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionCaptureFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionCaptureFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionRefundPending',
    describeRoute({
      summary: 'Payment session refund pending',
      description:
        'Triggered when the `acceptance.payment_session.refund_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionRefundPendingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionRefundPendingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionRefundSucceeded',
    describeRoute({
      summary: 'Payment session refund succeeded',
      description:
        'Triggered when the `acceptance.payment_session.refund_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionRefundSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(AcceptancePaymentSessionRefundSucceededEventSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionRefundFailed',
    describeRoute({
      summary: 'Payment session refund failed',
      description:
        'Triggered when the `acceptance.payment_session.refund_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionRefundFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionRefundFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionVoidPending',
    describeRoute({
      summary: 'Payment session void pending',
      description:
        'Triggered when the `acceptance.payment_session.void_pending` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionVoidPendingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionVoidPendingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionVoidSucceeded',
    describeRoute({
      summary: 'Payment session void succeeded',
      description:
        'Triggered when the `acceptance.payment_session.void_succeeded` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionVoidSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionVoidSucceededEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptancePaymentSessionVoidFailed',
    describeRoute({
      summary: 'Payment session void failed',
      description:
        'Triggered when the `acceptance.payment_session.void_failed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'acceptancePaymentSessionVoidFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Payment Sessions'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptancePaymentSessionVoidFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateCreated',
    describeRoute({
      summary: 'Mandate created',
      description:
        'Triggered when a mandate is created and enters `created` status. It is not yet usable; the customer must complete approval before it can be debited.',
      operationId: 'acceptanceMandateCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateCanceled',
    describeRoute({
      summary: 'Mandate canceled',
      description:
        "Triggered when the merchant cancels a mandate. The mandate's `status` becomes `canceled` and `canceledAt` is set. The on-chain spending allowance is unaffected; it is removed only when a wallet revocation sets `mandate.revokedAt`.",
      operationId: 'acceptanceMandateCanceledWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateCanceledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateApprovalInitiated',
    describeRoute({
      summary: 'Mandate approval initiated',
      description:
        "Triggered when a customer submits a mandate approval. The mandate's `status` is `approval_pending` and it is not yet usable. No action is required while the approval is processing; wait for the `approval_succeeded` or `approval_failed` event.",
      operationId: 'acceptanceMandateApprovalInitiatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateApprovalInitiatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateApprovalSucceeded',
    describeRoute({
      summary: 'Mandate approval succeeded',
      description:
        "Triggered when a mandate approval succeeds. The mandate's `status` becomes `approval_succeeded`, its `source` is set, and it is now usable.",
      operationId: 'acceptanceMandateApprovalSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateApprovalSucceededEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateApprovalFailed',
    describeRoute({
      summary: 'Mandate approval failed',
      description:
        "Triggered when a mandate approval fails. The mandate's `status` becomes `approval_failed` and it is not usable. Inspect `data.approval.error` and retry by submitting a new approval.",
      operationId: 'acceptanceMandateApprovalFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateApprovalFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateRevocationInitiated',
    describeRoute({
      summary: 'Mandate revocation initiated',
      description:
        'Triggered when a wallet revocation is submitted. `mandate.status` becomes `revocation_pending`. This happens regardless of whether the mandate was previously canceled. New authorizations are blocked while in `revocation_pending`. Wait for `revocation_succeeded` or `revocation_failed` before acting.',
      operationId: 'acceptanceMandateRevocationInitiatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateRevocationInitiatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateRevocationSucceeded',
    describeRoute({
      summary: 'Mandate revocation succeeded',
      description:
        'Triggered when a wallet revocation completes. The spending allowance has been removed on-chain, `mandate.revokedAt` is set, and `mandate.status` becomes `revocation_succeeded`. This is terminal: the allowance is gone and the mandate can no longer be authorized against. It applies regardless of whether the mandate was previously canceled (`canceledAt` remains set).',
      operationId: 'acceptanceMandateRevocationSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateRevocationSucceededEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceMandateRevocationFailed',
    describeRoute({
      summary: 'Mandate revocation failed',
      description:
        'Triggered when a wallet revocation fails. `mandate.status` becomes `revocation_failed`. The spending allowance was not removed, so the mandate remains usable if it was usable before the attempt (`revokedAt` stays unset). Inspect `revocation.error` for the reason, then retry with a new wallet revocation.',
      operationId: 'acceptanceMandateRevocationFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Mandates'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceMandateRevocationFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceDisbursementPending',
    describeRoute({
      summary: 'Disbursement pending',
      description:
        'Sends an `acceptance.disbursement.pending` event to your configured webhook URL when a disbursement is created with `pending` status.',
      operationId: 'acceptanceDisbursementPendingWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Disbursements'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceDisbursementPendingEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceDisbursementSucceeded',
    describeRoute({
      summary: 'Disbursement succeeded',
      description:
        'Sends an `acceptance.disbursement.succeeded` event to your configured webhook URL when a disbursement succeeds.',
      operationId: 'acceptanceDisbursementSucceededWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Disbursements'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceDisbursementSucceededEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceDisbursementFailed',
    describeRoute({
      summary: 'Disbursement failed',
      description:
        'Sends an `acceptance.disbursement.failed` event to your configured webhook URL when a disbursement fails.',
      operationId: 'acceptanceDisbursementFailedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Disbursements'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceDisbursementFailedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceTopUpLinkCreated',
    describeRoute({
      summary: 'Top-Up Link created',
      description:
        "Triggered when the `acceptance.top_up_link.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. `data.topUpLink` carries the complete immutable Top-Up Link resource as created. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.",
      operationId: 'acceptanceTopUpLinkCreatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Top-Up Links'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceTopUpLinkCreatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/acceptanceTopUpLinkFundsAdded',
    describeRoute({
      summary: 'Top-Up Link funds added',
      description:
        "Triggered when the `acceptance.top_up_link.funds_added` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. The event reports the purchase that spent the link. Because a link funds a single purchase, it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts.",
      operationId: 'acceptanceTopUpLinkFundsAddedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Top-Up Links'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AcceptanceTopUpLinkFundsAddedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/healthStatusUpdated',
    describeRoute({
      summary: 'Service health updated',
      description:
        'Fires whenever the operational status of a CDP service or operation changes — an outage begins, its severity changes, or it recovers to `operational`. Subscribe to react to CDP disruptions in real time.',
      operationId: 'healthStatusUpdatedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Health'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthStatusUpdatedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/healthMaintenanceScheduled',
    describeRoute({
      summary: 'Maintenance scheduled',
      description:
        'Fires when a maintenance window is scheduled for a CDP service or operation, ahead of it starting. Subscribe for advance notice to plan around planned downtime.',
      operationId: 'healthMaintenanceScheduledWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Health'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthMaintenanceScheduledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/healthMaintenanceStarted',
    describeRoute({
      summary: 'Maintenance started',
      description:
        "Fires when a previously scheduled maintenance window begins; the affected service's or operation's effective status is recomputed and reports `under_maintenance`, unless an organic outage is already in progress, which continues to take priority. Subscribe to react in real time when a dependency enters maintenance.",
      operationId: 'healthMaintenanceStartedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Health'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthMaintenanceStartedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/healthMaintenanceCompleted',
    describeRoute({
      summary: 'Maintenance completed',
      description:
        "Fires when a maintenance window ends normally; the affected service's or operation's effective status is recomputed and returns to `operational`, unless an organic outage remains in progress, which continues to take priority.",
      operationId: 'healthMaintenanceCompletedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Health'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthMaintenanceCompletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/healthMaintenanceCanceled',
    describeRoute({
      summary: 'Maintenance canceled',
      description:
        'Fires when a previously scheduled maintenance window is canceled before it starts.',
      operationId: 'healthMaintenanceCanceledWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Health'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthMaintenanceCanceledEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customersCapabilityChanged',
    describeRoute({
      summary: 'Customers capability changed',
      description:
        'Triggered when the `customers.capability.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'customersCapabilityChangedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Customers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomersCapabilityChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customersCustomerDeleted',
    describeRoute({
      summary: 'Customer deleted',
      description:
        'Triggered when the `customers.customer.deleted` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'customersCustomerDeletedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Customers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomersCustomerDeletedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customersRequirementChanged',
    describeRoute({
      summary: 'Customers requirement changed',
      description:
        'Triggered when the `customers.requirement.changed` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured.',
      operationId: 'customersRequirementChangedWebhook',
      security: [{ webhookSignature: [] }],
      tags: ['Customers'],
      responses: {
        '200': { description: 'Webhook received and processed successfully.' },
        '401': { description: 'Invalid signature.' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-webhook-signature': Schema.String, 'x-hook0-signature': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomersRequirementChangedEventSchema)),
    (c) => { throw new Error('Not implemented') },
  )
