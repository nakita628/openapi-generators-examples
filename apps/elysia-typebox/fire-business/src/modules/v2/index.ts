import { Elysia, t } from 'elysia'
import {
  AccountConfigurationSchema,
  AccountDetailsSchema,
  AccountV2Schema,
  ActivitySchema,
  AddressSchema,
  ApiErrorSchema,
  ApiErrorV2Schema,
  AspspSchema,
  BatchItemInternationalTransferSchema,
  BusinessAddressSchema,
  BusinessServiceSchema,
  CountrySchema,
  CurrencySchema,
  EventsSchema,
  FeeRuleSchema,
  FeeRuleFixedAmountSchema,
  FeeRuleMaxMinSchema,
  FxRateSchema,
  InternationalDetailsSchema,
  ItemSchema,
  LevelSchema,
  LimitSchema,
  LocalDetailsSchema,
  NewBatchItemResponseSchema,
  NewPayeesBatchSchema,
  OrderDetailsSchema,
  PaymentRequestPaymentSchema,
  PaymentRequestReportSchema,
  PaymentRequestSummarySchema,
  PaymentRequestsSentSchema,
  PublicPaymentRequestSchema,
  RelatedPartyFireAccountSchema,
  SenderSchema,
  ServiceSchema,
  ServiceGroupSchema,
  StatusSchema,
  ToSchema,
  WebhookSchema,
  WebhookEventSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AccountConfiguration: AccountConfigurationSchema,
    AccountDetails: AccountDetailsSchema,
    AccountV2: AccountV2Schema,
    Activity: ActivitySchema,
    Address: AddressSchema,
    ApiError: ApiErrorSchema,
    ApiErrorV2: ApiErrorV2Schema,
    Aspsp: AspspSchema,
    BatchItemInternationalTransfer: BatchItemInternationalTransferSchema,
    BusinessAddress: BusinessAddressSchema,
    BusinessService: BusinessServiceSchema,
    Country: CountrySchema,
    Currency: CurrencySchema,
    Events: EventsSchema,
    FeeRule: FeeRuleSchema,
    FeeRuleFixedAmount: FeeRuleFixedAmountSchema,
    FeeRuleMaxMin: FeeRuleMaxMinSchema,
    FxRate: FxRateSchema,
    InternationalDetails: InternationalDetailsSchema,
    Item: ItemSchema,
    Level: LevelSchema,
    Limit: LimitSchema,
    LocalDetails: LocalDetailsSchema,
    NewBatchItemResponse: NewBatchItemResponseSchema,
    NewPayeesBatch: NewPayeesBatchSchema,
    OrderDetails: OrderDetailsSchema,
    PaymentRequestPayment: PaymentRequestPaymentSchema,
    PaymentRequestReport: PaymentRequestReportSchema,
    PaymentRequestSummary: PaymentRequestSummarySchema,
    PaymentRequestsSent: PaymentRequestsSentSchema,
    PublicPaymentRequest: PublicPaymentRequestSchema,
    RelatedPartyFireAccount: RelatedPartyFireAccountSchema,
    Sender: SenderSchema,
    Service: ServiceSchema,
    ServiceGroup: ServiceGroupSchema,
    Status: StatusSchema,
    To: ToSchema,
    Webhook: WebhookSchema,
    WebhookEvent: WebhookEventSchema,
  })
  .get('/v2/accounts', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getAccountsV2Response200,
      400: V2Model.getAccountsV2Response400,
      401: V2Model.getAccountsV2Response401,
      403: V2Model.getAccountsV2Response403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'List accounts (V2)',
      description:
        'This endpoint returns all the accounts on your Fire profile. Ordered by Alias ascending. Can be paginated. You will need to enable PERM_BUSINESS_GET_ACCOUNTS to use this endpoint.',
      operationId: 'getAccountsV2',
    },
  })
  .get('/v2/accounts/:ican', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getAccountByIdV2Params,
    response: {
      200: 'AccountV2',
      400: V2Model.getAccountByIdV2Response400,
      401: V2Model.getAccountByIdV2Response401,
      403: V2Model.getAccountByIdV2Response403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Get details of an account (V2)',
      description:
        'This endpoint will return an array of information about the account. You can retrieve the details of a Fire Account by its `ican`. You will need to enable PERM_BUSINESS_GET_ACCOUNT to use this endpoint.',
      operationId: 'getAccountByIdV2',
    },
  })
  .put('/v2/accounts/:ican', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateAccountConfigParams,
    body: 'AccountConfiguration',
    response: {
      204: t.Void(),
      400: V2Model.updateAccountConfigResponse400,
      401: V2Model.updateAccountConfigResponse401,
      403: V2Model.updateAccountConfigResponse403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Update account configuration',
      description:
        'This endpoint changes the name associated with an account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT to use this endpoint.',
      operationId: 'updateAccountConfig',
    },
  })
  .put('/v2/accounts/:ican/internationaldetails', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.requestInternationalDetailsParams,
    response: {
      204: t.Void(),
      400: V2Model.requestInternationalDetailsResponse400,
      401: V2Model.requestInternationalDetailsResponse401,
      403: V2Model.requestInternationalDetailsResponse403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Request international account details',
      description:
        'This endpoint will request international account details to be added to your Fire account. You will need to enable PERM_BUSINESS_PUT_ACCOUNT_INTERNATIONALDETAILS to use this endpoint. Please note this feature is currently in pilot testing, and therefore only available to certain customers.',
      operationId: 'requestInternationalDetails',
    },
  })
  .get('/v2/activities', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getActivitiesResponse200,
      400: V2Model.getActivitiesResponse400,
      401: V2Model.getActivitiesResponse401,
      403: V2Model.getActivitiesResponse403,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Get activity',
      description:
        'This endpoint will retrieve the details of all activity on your Fire Accounts. You will need to enable PERM_BUSINESS_GET_ACTIVITIES to use this endpoint.',
      operationId: 'getActivities',
    },
  })
  .get('/v2/paymentrequests/:paymentRequestCode/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPaymentRequestPaymentsv2Params,
    response: {
      200: 'PaymentRequestPayment',
      400: V2Model.getPaymentRequestPaymentsv2Response400,
      401: V2Model.getPaymentRequestPaymentsv2Response401,
      403: V2Model.getPaymentRequestPaymentsv2Response403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get list of all payment attempts related to a payment request',
      description:
        'This endpoint will retrieve the list of payments attempted against an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_PAYMENTS to use this endpoint.\n',
      operationId: 'getPaymentRequestPaymentsv2',
    },
  })
  .get('/v2/paymentrequests/:paymentRequestCode/reports', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPaymentRequestReportV2Params,
    response: {
      200: 'PaymentRequestReport',
      400: V2Model.getPaymentRequestReportV2Response400,
      401: V2Model.getPaymentRequestReportV2Response401,
      403: V2Model.getPaymentRequestReportV2Response403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get a report from a payment request',
      description:
        'This endpoint will retrieve a report for an Open Banking Payment request. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_REPORTS to use this endpoint.\n',
      operationId: 'getPaymentRequestReportV2',
    },
  })
  .get('/v2/paymentrequests/sent', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'PaymentRequestsSent',
      400: V2Model.getPaymentRequestsSentV2Response400,
      401: V2Model.getPaymentRequestsSentV2Response401,
      403: V2Model.getPaymentRequestsSentV2Response403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get a list of payment request transactions',
      description:
        'This endpoint will retrieve the list of open banking payment requests made on your account. You will need to enable PERM_BUSINESS_GET_PAYMENT_REQUEST_TRANSACTIONS to use this endpoint.\n',
      operationId: 'getPaymentRequestsSentV2',
    },
  })
  .get('/v2/paymentrequests/:paymentRequestCode/public', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPublicPaymentRequestParams,
    response: {
      200: 'PublicPaymentRequest',
      400: V2Model.getPublicPaymentRequestResponse400,
      401: V2Model.getPublicPaymentRequestResponse401,
      403: V2Model.getPublicPaymentRequestResponse403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'List details of a public payment request',
      description:
        'This endpoint returns an object of payment request information. You will need to enable PERM_BUSINESS_GET_PUBLIC_PAYMENT_REQUEST to use this endpoint.',
      operationId: 'getPublicPaymentRequest',
    },
  })
  .get('/v2/fx/rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getFXRatesQuery,
    response: {
      200: 'FxRate',
      400: V2Model.getFXRatesResponse400,
      401: V2Model.getFXRatesResponse401,
      403: V2Model.getFXRatesResponse403,
    },
    detail: {
      tags: ['FX'],
      summary: 'Get FX rates',
      description:
        'This endpoint returns the exchange rate between two currencies. You will need to enable PERM_BUSINESS_GET_FX_RATE to use this endpoint.',
      operationId: 'getFXRates',
    },
  })
  .get('/v2/limits', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Limit',
      400: V2Model.getLimitsResponse400,
      401: V2Model.getLimitsResponse401,
      403: V2Model.getLimitsResponse403,
    },
    detail: {
      tags: ['Profile Management'],
      summary: 'List all limits',
      description:
        'This endpoint returns an array of limit information. You will need to enable PERM_BUSINESS_GET_LIMITS to use this endpoint.',
      operationId: 'getLimits',
    },
  })
  .get('/v2/webhooks/:webhookId/events/:event/test', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.sendTestWebhookParams,
    response: {
      200: t.Void(),
      400: V2Model.sendTestWebhookResponse400,
      401: V2Model.sendTestWebhookResponse401,
      403: V2Model.sendTestWebhookResponse403,
    },
    detail: {
      tags: ['API and Webhooks'],
      summary: 'Send test webhooks',
      description:
        'This endpoint sends a test webhook response for a selected event to the chosen URL. You will need to enable PERM_BUSINESS_GET_WEBHOOK_EVENT_TEST to use this endpoint.',
      operationId: 'sendTestWebhook',
    },
  })
  .get('/v2/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getWebhookEventsResponse200,
      400: V2Model.getWebhookEventsResponse400,
      401: V2Model.getWebhookEventsResponse401,
      403: V2Model.getWebhookEventsResponse403,
    },
    detail: {
      tags: ['API and Webhooks'],
      summary: 'List all webhooks',
      description:
        'This endpoint lists all webhooks on your Fire account. You will need to enable PERM_BUSINESS_GET_WEBHOOKS to use this endpoint.',
      operationId: 'getWebhookEvents',
    },
  })
  .get('/v2/batches/:batchUuid/newpayees', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getNewPayeeBatchParams,
    response: {
      200: 'NewPayeesBatch',
      400: V2Model.getNewPayeeBatchResponse400,
      401: V2Model.getNewPayeeBatchResponse401,
      403: V2Model.getNewPayeeBatchResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'List new payees in a batch',
      description:
        'This endpoint will retrieve a list of details of batch items with new payees. You will need to enable PERM_BUSINESS_GET_BATCH_NEWPAYEES to use this endpoint.\n',
      operationId: 'getNewPayeeBatch',
    },
  })
  .get('/v2/payments/:paymentUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getPaymentDetailsv2Params,
    response: {
      200: 'PaymentRequestPayment',
      400: V2Model.getPaymentDetailsv2Response400,
      401: V2Model.getPaymentDetailsv2Response401,
      403: V2Model.getPaymentDetailsv2Response403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Get payment details',
      description:
        "This endpoint will return the details of a specific open banking payment. You will need to enable PERM_BUSINESS_GET_PAYMENT to use this endpoint.\n\nAs your customer goes through the payment submission journey, the payment status will change. The endpoint will return one of the following statuses:\n\n* `AWAITING_AUTHORISATION` - This is the initial status of all payments, indicating that the user has consented to be directed to their ASPSP/Bank's application. Payments remaining at this status may be considered abandoned.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts require dual authorisation for payments.\n* `NOT_AUTHORISED` - This is a final status, and indicates that the payment initiation was cancelled by the customer, rejected by the ASPSP/Bank, an error response returned by the ASPSP/Bank, eg. low balance in the customers account.\n* `PENDING` - The customer has authorised the payment in their app, but their ASPSP/bank may want to carry out an internal check before funding the transaction.\n* `AUTHORISED` - The payment is successfully initiated, having been authorised by your customer and their ASPSP/Bank.\n\nOnce the payment is successfully initiated, ie. `AUTHORISED`, the ASPSP/Bank should settle the funds, which are then applied to your Fire account.\n\n* `FUNDS_CONFIRMED` - This status is currently available for GBP payments only. The payment has been received by Fire and will be applied to your account in the next file run.\n* `SETTLED` - This is a final status, indicating that funds have been applied to your Fire GBP or EUR account.\n",
      operationId: 'getPaymentDetailsv2',
    },
  })
  .get('/v2/batches/:batchUuid/internationaltransfers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.getItemsBatchInternationalTransferParams,
    query: V2Model.getItemsBatchInternationalTransferQuery,
    response: {
      200: V2Model.getItemsBatchInternationalTransferResponse200,
      400: V2Model.getItemsBatchInternationalTransferResponse400,
      401: V2Model.getItemsBatchInternationalTransferResponse401,
      403: V2Model.getItemsBatchInternationalTransferResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'List items for an international transfer batch',
      description:
        'Returns a paginated list of items in the specified batch. You will need to enable PERM_BUSINESS_GET_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
      operationId: 'getItemsBatchInternationalTransfer',
    },
  })
  .post('/v2/batches/:batchUuid/internationaltransfers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addInternationalTransferBatchPaymentParams,
    body: V2Model.addInternationalTransferBatchPaymentBody,
    response: {
      200: 'NewBatchItemResponse',
      400: V2Model.addInternationalTransferBatchPaymentResponse400,
      401: V2Model.addInternationalTransferBatchPaymentResponse401,
      403: V2Model.addInternationalTransferBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Add an international transfer to a Batch',
      description:
        'This endpoint allows you to add an international transfer to a batch. International transfers must be added to a batch using the Payee ID (**Mode 1**). Payees must be set up using the web application.\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n',
      operationId: 'addInternationalTransferBatchPayment',
    },
  })
  .delete('/v2/batches/:batchUuid/internationaltransfers/:itemUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteInternationalTransferBatchPaymentParams,
    response: {
      200: t.Void(),
      400: V2Model.deleteInternationalTransferBatchPaymentResponse400,
      401: V2Model.deleteInternationalTransferBatchPaymentResponse401,
      403: V2Model.deleteInternationalTransferBatchPaymentResponse403,
    },
    detail: {
      tags: ['Batch Payments'],
      summary: 'Remove an international transfer from a batch',
      description:
        'This endpoint will remove a payment from an existing Batch (International Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state). You will need to enable PERM_BUSINESS_DELETE_BATCH_INTERNATIONALTRANSFERS to use this endpoint.',
      operationId: 'deleteInternationalTransferBatchPayment',
    },
  })
  .get('/v2/users/:userId/address', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getUserAddressParams,
    response: {
      200: 'Address',
      400: V2Model.getUserAddressResponse400,
      401: V2Model.getUserAddressResponse401,
      403: V2Model.getUserAddressResponse403,
    },
    detail: {
      tags: ['Profile Management'],
      summary: 'Get the address of a user',
      description:
        'This endpoint will return the address of a specific Fire user. You will need to enable PERM_BUSINESS_GET_USER_ADDRESS to use this endpoint.',
      operationId: 'getUserAddress',
    },
  })
  .get('/v2/services', () => { throw new Error('Not implemented') }, {
    response: {
      200: V2Model.getServiceFeesResponse200,
      400: V2Model.getServiceFeesResponse400,
      401: V2Model.getServiceFeesResponse401,
      403: V2Model.getServiceFeesResponse403,
    },
    detail: {
      tags: ['Profile Management'],
      summary: 'Get service Fees and info',
      description:
        'This endpoint returns an array of the services and fees associated with them. You will need to enable PERM_BUSINESS_GET_SERVICES to use this endpoint.',
      operationId: 'getServiceFees',
    },
  })
  .put('/v2/paymentrequests/:paymentRequestCode/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updatePaymentRequestParams,
    body: 'Status',
    response: {
      204: t.Void(),
      400: V2Model.updatePaymentRequestResponse400,
      401: V2Model.updatePaymentRequestResponse401,
      403: V2Model.updatePaymentRequestResponse403,
    },
    detail: {
      tags: ['Open Banking'],
      summary: 'Update the status of a payment request',
      description:
        'This endpoint will update the status of a payment request. The payment request should be active or removed. You will need to enable PERM_BUSINESS_PUT_PAYMENT_REQUEST_STATUS to use this endpoint.\n',
      operationId: 'updatePaymentRequest',
    },
  })
