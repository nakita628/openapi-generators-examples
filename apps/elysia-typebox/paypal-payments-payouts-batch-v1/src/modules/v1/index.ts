import { Elysia } from 'elysia'
import {
  AlternateNotificationMethodSchema,
  ApplicationContextSchema,
  BatchEnumSchema,
  CreatePayoutRequestSchema,
  CurrencySchema,
  DefinitionsLinkDescriptionListSchema,
  ErrorSchema,
  ErrorDetails2Schema,
  ErrorDetailsListSchema,
  FundingSourceSchema,
  LanguageSchema,
  LinkDescriptionSchema,
  LinkDescriptionListSchema,
  NameSchema,
  PayoutSchema,
  PayoutBatchSchema,
  PayoutBatchDefinitionsLinkDescriptionListSchema,
  PayoutBatchHeaderSchema,
  PayoutBatchItemsSchema,
  PayoutBatchItemsDefinitionsLinkDescriptionListSchema,
  PayoutBatchItemsListSchema,
  PayoutCurrencyConversionSchema,
  PayoutHeaderSchema,
  PayoutItemSchema,
  PayoutItemDefinitionsLinkDescriptionListSchema,
  PayoutItemDetailSchema,
  PayoutItemRequestSchema,
  PayoutItemRequestListSchema,
  PayoutSenderBatchHeaderSchema,
  PhoneSchema,
  PurposeEnumSchema,
  RecipientEnumSchema,
  RecipientWalletEnumSchema,
  SenderBatchHeaderSchema,
  TransactionEnumSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AlternateNotificationMethod: AlternateNotificationMethodSchema,
    ApplicationContext: ApplicationContextSchema,
    BatchEnum: BatchEnumSchema,
    CreatePayoutRequest: CreatePayoutRequestSchema,
    Currency: CurrencySchema,
    DefinitionsLinkDescriptionList: DefinitionsLinkDescriptionListSchema,
    Error: ErrorSchema,
    ErrorDetails2: ErrorDetails2Schema,
    ErrorDetailsList: ErrorDetailsListSchema,
    FundingSource: FundingSourceSchema,
    Language: LanguageSchema,
    LinkDescription: LinkDescriptionSchema,
    LinkDescriptionList: LinkDescriptionListSchema,
    Name: NameSchema,
    Payout: PayoutSchema,
    PayoutBatch: PayoutBatchSchema,
    PayoutBatchDefinitionsLinkDescriptionList: PayoutBatchDefinitionsLinkDescriptionListSchema,
    PayoutBatchHeader: PayoutBatchHeaderSchema,
    PayoutBatchItems: PayoutBatchItemsSchema,
    PayoutBatchItemsDefinitionsLinkDescriptionList:
      PayoutBatchItemsDefinitionsLinkDescriptionListSchema,
    PayoutBatchItemsList: PayoutBatchItemsListSchema,
    PayoutCurrencyConversion: PayoutCurrencyConversionSchema,
    PayoutHeader: PayoutHeaderSchema,
    PayoutItem: PayoutItemSchema,
    PayoutItemDefinitionsLinkDescriptionList: PayoutItemDefinitionsLinkDescriptionListSchema,
    PayoutItemDetail: PayoutItemDetailSchema,
    PayoutItemRequest: PayoutItemRequestSchema,
    PayoutItemRequestList: PayoutItemRequestListSchema,
    PayoutSenderBatchHeader: PayoutSenderBatchHeaderSchema,
    Phone: PhoneSchema,
    PurposeEnum: PurposeEnumSchema,
    RecipientEnum: RecipientEnumSchema,
    RecipientWalletEnum: RecipientWalletEnumSchema,
    SenderBatchHeader: SenderBatchHeaderSchema,
    TransactionEnum: TransactionEnumSchema,
  })
  .post('/v1/payments/payouts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.payoutsPostHeaders,
    body: 'CreatePayoutRequest',
    response: { 201: 'Payout', 400: 'Error', 403: 'Error', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['payouts'],
      summary: 'Create batch payout',
      description:
        'Creates a batch payout. In the JSON request body, pass a `sender_batch_header` and an `items` array. The `sender_batch_header` defines how to handle the payout. The `items` array defines the payout items.<br/>You can make payouts to one or more recipients.<blockquote><strong>Notes:</strong> <ul><li><p>PayPal does not process duplicate payouts. If you specify a <code>sender_batch_id</code> that was used in the last 30 days, the API rejects the request with an error message that shows the duplicate <code>sender_batch_id</code> and includes a HATEOAS link to the original payout with the same <code>sender_batch_id</code>.</p><p>If you receive an HTTP <code>5<i>nn</i></code> status code, you can safely retry the request with the same <code>sender_batch_id</code>.</p></li><li><p>The Payouts API does not support build notation (BN) codes. In a future Payouts release, you can optionally provide BN codes in the <code>PayPal-Partner-Attribution-Id</code> request header.</p><p>For information about the <code>PayPal-Partner-Attribution-Id</code> header, see <a href="/api/rest/requests/#http-request-headers">HTTP request headers</a>. To learn about or request a BN code, contact your partner manager or see <a href="https://www.paypal.com/us/webapps/mpp/partner-program">PayPal Partner Program</a>.</p></li></ul></blockquote>',
      operationId: 'payouts.post',
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
    },
  })
  .get('/v1/payments/payouts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.payoutsGetParams,
    query: V1Model.payoutsGetQuery,
    response: { 200: 'PayoutBatch', 404: 'Error', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['payouts'],
      summary: 'Show payout batch details',
      description:
        'Shows the latest status of a batch payout. Includes the transaction status and other data for individual payout items.',
      operationId: 'payouts.get',
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
    },
  })
  .get('/v1/payments/payouts-item/:payout_item_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.payoutsItemGetParams,
    response: { 200: 'PayoutItem', 404: 'Error', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['payouts-item'],
      summary: 'Show payout item details',
      description:
        'Shows details for a payout item, by ID. A <code>payout_item_id</code> helps you identify denied payments. If a payment is denied, you can use the <code>payout_item_id</code> to identify the payment even if it lacks a <code>transaction_id</code>.',
      operationId: 'payouts-item.get',
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
    },
  })
  .post('/v1/payments/payouts-item/:payout_item_id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.payoutsItemCancelParams,
    response: { 200: 'PayoutItem', 400: 'Error', 404: 'Error', 500: 'Error', default: 'Error' },
    detail: {
      tags: ['payouts-item'],
      summary: 'Cancel unclaimed payout item',
      description:
        'Cancels an unclaimed payout item, by ID. If no one claims the unclaimed item within 30 days, the API automatically returns the funds to the sender. Use this call to cancel the unclaimed item before the automatic 30-day refund. You can cancel payout items with a <code>transaction_status</code> of <code>UNCLAIMED</code>.',
      operationId: 'payouts-item.cancel',
      security: [{ Oauth2: ['https://uri.paypal.com/payments/payouts'] }],
    },
  })
