import { t, type UnwrapSchema } from 'elysia'
import {
  AccountV2Schema,
  ActivitySchema,
  ApiErrorSchema,
  ApiErrorV2Schema,
  BatchItemInternationalTransferSchema,
  BusinessServiceSchema,
  WebhookEventSchema,
} from '../../components/schemas'

export const V2Model = {
  getAccountsV2Response200: t.Object(
    { activities: t.Optional(t.Array(AccountV2Schema)) },
    { title: 'accountsV2' },
  ),
  getAccountsV2Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getAccountsV2Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getAccountsV2Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getAccountByIdV2Params: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getAccountByIdV2Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getAccountByIdV2Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getAccountByIdV2Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  updateAccountConfigParams: t.Object({
    ican: t.String({ example: '12345', description: 'The unique id for the account' }),
  }),
  updateAccountConfigResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  updateAccountConfigResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  updateAccountConfigResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  requestInternationalDetailsParams: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  requestInternationalDetailsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  requestInternationalDetailsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  requestInternationalDetailsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getActivitiesResponse200: t.Object(
    { activities: t.Optional(t.Array(ActivitySchema)) },
    { title: 'activities' },
  ),
  getActivitiesResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getActivitiesResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getActivitiesResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestPaymentsv2Params: t.Object({
    paymentRequestCode: t.String({
      example: '1234abcd',
      description: 'The unique 8-character code identifying the payment request.',
    }),
  }),
  getPaymentRequestPaymentsv2Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestPaymentsv2Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestPaymentsv2Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestReportV2Params: t.Object({
    paymentRequestCode: t.String({
      example: '1234abcd',
      description: 'The unique 8-character code identifying the payment request.',
    }),
  }),
  getPaymentRequestReportV2Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestReportV2Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestReportV2Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestsSentV2Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestsSentV2Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentRequestsSentV2Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPublicPaymentRequestParams: t.Object({
    paymentRequestCode: t.String({
      example: '1234abcd',
      description: 'The unique 8-character code identifying the payment request.',
    }),
  }),
  getPublicPaymentRequestResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPublicPaymentRequestResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPublicPaymentRequestResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getFXRatesQuery: t.Object({
    sellCurrency: t.String({ description: 'The currency the money is currently in' }),
    buyCurrency: t.String({ description: 'The currency the money is being converted to' }),
  }),
  getFXRatesResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getFXRatesResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getFXRatesResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getLimitsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getLimitsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getLimitsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  sendTestWebhookParams: t.Object({
    webhookId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 32,
      description: 'The ID of the webhook to test',
    }),
    event: t.UnionEnum(
      [
        'LODGEMENT_RECEIVED',
        'PAYMENT_RECEIVED',
        'PAYMENT_REQUEST_PAYMENT_RECEIVED',
        'ACCOUNT_CREATED',
        'CARD_CREATED',
        'CARD_AUTHORISATION',
        'CARD_SETTLEMENT',
        'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
        'PIS_LODGEMENT_RECEIVED',
      ],
      {
        example: 'CARD_AUTHORISATION',
        description:
          'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
        default: undefined,
      },
    ),
  }),
  sendTestWebhookResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  sendTestWebhookResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  sendTestWebhookResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getWebhookEventsResponse200: t.Array(WebhookEventSchema),
  getWebhookEventsResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getWebhookEventsResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getWebhookEventsResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getNewPayeeBatchParams: t.Object({
    batchUuid: t.String({
      example: '2DF456A-1234-5ABC-BAC0-C0CED23544F1',
      description: 'The UUID for the batch',
    }),
  }),
  getNewPayeeBatchResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getNewPayeeBatchResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getNewPayeeBatchResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentDetailsv2Params: t.Object({
    paymentUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The unique id for the transaction.',
    }),
  }),
  getPaymentDetailsv2Response400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentDetailsv2Response401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getPaymentDetailsv2Response403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchInternationalTransferParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getItemsBatchInternationalTransferQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '0',
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '10',
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
  }),
  getItemsBatchInternationalTransferResponse200: t.Object(
    {
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
      items: t.Optional(t.Array(BatchItemInternationalTransferSchema)),
    },
    { title: 'batchItemsInternationalTransfer' },
  ),
  getItemsBatchInternationalTransferResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchInternationalTransferResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getItemsBatchInternationalTransferResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addInternationalTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  addInternationalTransferBatchPaymentBody: t.Object(
    {
      icanFrom: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2001,
          description: 'The Fire account ID for the fire.com account the funds are taken from.',
        }),
      ),
      payeeId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 15002,
          description: 'The ID of the existing payee',
        }),
      ),
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 500,
          description:
            'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        }),
      ),
      myRef: t.Optional(
        t.String({
          example: 'Payment to John Smith for Consultancy in device.',
          description:
            'The reference on the transaction for your records - not shown to the beneficiary.',
        }),
      ),
      yourRef: t.Optional(
        t.String({
          example: 'ACME LTD - INV 23434',
          description:
            'The reference on the transaction - displayed on the beneficiary bank statement.',
        }),
      ),
      paymentReason: t.Optional(
        t.String({
          example: 'Invoice Payment, Salary/Dividend Payment',
          description:
            'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
        }),
      ),
    },
    { title: 'batchItemInternationalTransferMode1' },
  ),
  addInternationalTransferBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addInternationalTransferBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  addInternationalTransferBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteInternationalTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
    itemUuid: t.String({ description: 'The uuid of the item to remove.' }),
  }),
  deleteInternationalTransferBatchPaymentResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteInternationalTransferBatchPaymentResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  deleteInternationalTransferBatchPaymentResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorSchema)) },
    { title: 'apiErrors' },
  ),
  getUserAddressParams: t.Object({
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 14059,
      description: 'Lists a specific User',
    }),
  }),
  getUserAddressResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getUserAddressResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getUserAddressResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getServiceFeesResponse200: t.Array(BusinessServiceSchema, { title: 'businessServices' }),
  getServiceFeesResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getServiceFeesResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  getServiceFeesResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  updatePaymentRequestParams: t.Object({
    paymentRequestCode: t.String({
      example: 'xyzabcde',
      description: 'The code of the payment request to update',
    }),
  }),
  updatePaymentRequestResponse400: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  updatePaymentRequestResponse401: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
  updatePaymentRequestResponse403: t.Object(
    { errors: t.Optional(t.Array(ApiErrorV2Schema)) },
    { title: 'apiErrors' },
  ),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
