import { Elysia } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  BalancePlatformNotificationResponseSchema,
  BankAccountInfoSchema,
  CounterpartySchema,
  IncomingTransferNotificationDataSchema,
  IncomingTransferNotificationRequestSchema,
  MerchantDataSchema,
  NameSchema,
  NameLocationSchema,
  NotificationModificationDataSchema,
  OutgoingTransferNotificationDataSchema,
  OutgoingTransferNotificationRequestSchema,
  PaymentNotificationDataSchema,
  PaymentNotificationRequestSchema,
  PlatformPaymentSchema,
  RelayedAuthorisationDataSchema,
  ResourceReferenceSchema,
  ThreeDSecureSchema,
  TransactionEventViolationSchema,
  TransactionRuleReferenceSchema,
  TransactionRuleSourceSchema,
  TransactionRulesResultSchema,
  ValidationResultSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    BankAccountInfo: BankAccountInfoSchema,
    Counterparty: CounterpartySchema,
    IncomingTransferNotificationData: IncomingTransferNotificationDataSchema,
    IncomingTransferNotificationRequest: IncomingTransferNotificationRequestSchema,
    MerchantData: MerchantDataSchema,
    Name: NameSchema,
    NameLocation: NameLocationSchema,
    NotificationModificationData: NotificationModificationDataSchema,
    OutgoingTransferNotificationData: OutgoingTransferNotificationDataSchema,
    OutgoingTransferNotificationRequest: OutgoingTransferNotificationRequestSchema,
    PaymentNotificationData: PaymentNotificationDataSchema,
    PaymentNotificationRequest: PaymentNotificationRequestSchema,
    PlatformPayment: PlatformPaymentSchema,
    RelayedAuthorisationData: RelayedAuthorisationDataSchema,
    ResourceReference: ResourceReferenceSchema,
    ThreeDSecure: ThreeDSecureSchema,
    TransactionEventViolation: TransactionEventViolationSchema,
    TransactionRuleReference: TransactionRuleReferenceSchema,
    TransactionRuleSource: TransactionRuleSourceSchema,
    TransactionRulesResult: TransactionRulesResultSchema,
    ValidationResult: ValidationResultSchema,
  })
  .post('/webhooks/balancePlatform.incomingTransfer.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IncomingTransferNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Fund movements'],
      summary: 'Incoming transfer created',
      description:
        'Adyen sends this webhook when there are incoming funds due to a refund or a fund transfer. Use the `paymentId` to link to the original refund request or funds transfer request. Check the content of the webhook to differentiate the events.\n\n* For refunds, the webhook includes the payment instrument to which funds will be refunded.\n\n* For incoming fund transfers, the webhook only includes information about the balance account.',
      operationId: 'post-balancePlatform.incomingTransfer.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.incomingTransfer.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IncomingTransferNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Fund movements'],
      summary: 'Incoming transfer updated',
      description:
        'Adyen sends this webhook when funds were added to the balance account. This could be due to a refund or a funds transfer. Use the `data.id` to track the original incoming transfer resource in the `balancePlatform.incomingTransfer.created` webhook.\n\nThe `status` field indicates the event that triggered the webhook. \n\n* For refunds, the `status` is **Refunded**. \n\n* For incoming fund transfers, the `status` is **IncomingTransfer**.',
      operationId: 'post-balancePlatform.incomingTransfer.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.outgoingTransfer.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OutgoingTransferNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Fund movements'],
      summary: 'Outgoing transfer created',
      description:
        'Adyen sends this webhook when funds were deducted from a balance account due to a capture or a funds transfer. Use the `paymentId` to link to the original payment authorisation or funds transfer request.\n\nThe `status` field indicates the event that triggered the webhook. \n\n* For captures, the `status` will be **Captured**. \n\n* For outgoing fund transfers, the `status` will be **OutgoingTransfer**.',
      operationId: 'post-balancePlatform.outgoingTransfer.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.outgoingTransfer.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OutgoingTransferNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Fund movements'],
      summary: 'Outgoing transfer updated',
      description:
        'Adyen sends this webhook when there is updated information after funds have been deducted from a balance account. For example, if the fund transfer failed.\n\nUse the `data.id` to track the original outgoing transfer resource from the `balancePlatform.outgoingTransfer.created` webhook.',
      operationId: 'post-balancePlatform.outgoingTransfer.updated',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.payment.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payment authorisation, refund, or funds transfer initiated'],
      summary: 'Payment authorisation, refund, or funds transfer initiated',
      description:
        "Adyen sends this webhook when a payment authorisation, a refund, or a funds transfer has been initiated. This webhook only informs your server of requests. For the actual fund movements, you'll get the information from the subsequent outgoing or incoming transfer webhooks.\n\n To differentiate the requests, check the content of the webhook.\n\n* For payments, the webhook contains the authorisation result, information about the processing merchant, and shows a negative amount.\n\n * For refunds, the webhook contains to which payment instrument the funds will be refunded, and shows a positive amount.\n\n* For outgoing or incoming fund transfers, the webhook shows a positive or negative amount depending on the direction of the transfer, and only includes information about the balance account.",
      operationId: 'post-balancePlatform.payment.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.payment.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Payment authorisation, refund, or funds transfer initiated'],
      summary: 'Payment authorisation expired or cancelled',
      description:
        'Adyen sends this webhook when a payment authorisation has expired or has been cancelled. Use the `data.id` to track the original payment authorisation from the `balancePlatform.payment.created` webhook.',
      operationId: 'post-balancePlatform.payment.updated',
      security: [{ BasicAuth: [] }],
    },
  })
