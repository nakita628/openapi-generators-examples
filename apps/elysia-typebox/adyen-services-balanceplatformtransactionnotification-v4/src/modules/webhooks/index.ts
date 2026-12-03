import { Elysia } from 'elysia'
import {
  AmountSchema,
  BalancePlatformNotificationResponseSchema,
  BankCategoryDataSchema,
  InternalCategoryDataSchema,
  IssuedCardSchema,
  PaymentInstrumentSchema,
  PlatformPaymentSchema,
  RelayedAuthorisationDataSchema,
  ResourceReferenceSchema,
  ThreeDSecureSchema,
  TransactionSchema,
  TransactionNotificationRequestV4Schema,
  TransferNotificationValidationFactSchema,
  TransferViewSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Amount: AmountSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    BankCategoryData: BankCategoryDataSchema,
    InternalCategoryData: InternalCategoryDataSchema,
    IssuedCard: IssuedCardSchema,
    PaymentInstrument: PaymentInstrumentSchema,
    PlatformPayment: PlatformPaymentSchema,
    RelayedAuthorisationData: RelayedAuthorisationDataSchema,
    ResourceReference: ResourceReferenceSchema,
    ThreeDSecure: ThreeDSecureSchema,
    Transaction: TransactionSchema,
    TransactionNotificationRequestV4: TransactionNotificationRequestV4Schema,
    TransferNotificationValidationFact: TransferNotificationValidationFactSchema,
    TransferView: TransferViewSchema,
  })
  .post('/webhooks/balancePlatform.transaction.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionNotificationRequestV4',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Transaction created',
      description:
        'After a transfer is booked in a balance account, Adyen sends this webhook with information about the transaction.\n\n',
      operationId: 'post-balancePlatform.transaction.created',
      security: [{ BasicAuth: [] }],
    },
  })
