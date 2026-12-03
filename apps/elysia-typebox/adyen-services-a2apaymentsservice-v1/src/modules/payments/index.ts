import { Elysia } from 'elysia'
import {
  AccountHolderSchema,
  AccountIdentificationSchema,
  AmountSchema,
  CancelPaymentRequestSchema,
  CancelPaymentResponseSchema,
  ConfirmPaymentRequestSchema,
  ConfirmPaymentResponseSchema,
  CounterpartySchema,
  DefaultErrorResponseEntitySchema,
  HrefSchema,
  IdealPaymentDetailsRequestSchema,
  InvalidFieldSchema,
  LinksSchema,
  PaymentDetailsSchema,
  PaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  PaymentMethodSchema,
  PaymentSourceSchema,
} from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({
    AccountHolder: AccountHolderSchema,
    AccountIdentification: AccountIdentificationSchema,
    Amount: AmountSchema,
    CancelPaymentRequest: CancelPaymentRequestSchema,
    CancelPaymentResponse: CancelPaymentResponseSchema,
    ConfirmPaymentRequest: ConfirmPaymentRequestSchema,
    ConfirmPaymentResponse: ConfirmPaymentResponseSchema,
    Counterparty: CounterpartySchema,
    DefaultErrorResponseEntity: DefaultErrorResponseEntitySchema,
    Href: HrefSchema,
    IdealPaymentDetailsRequest: IdealPaymentDetailsRequestSchema,
    InvalidField: InvalidFieldSchema,
    Links: LinksSchema,
    PaymentDetails: PaymentDetailsSchema,
    PaymentDetailsRequest: PaymentDetailsRequestSchema,
    PaymentDetailsResponse: PaymentDetailsResponseSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentSource: PaymentSourceSchema,
  })
  .post('/payments/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CancelPaymentRequest',
    response: {
      200: 'CancelPaymentResponse',
      400: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Cancel payment',
      description: 'Cancels the payment. Returns a URL for user redirection.',
      operationId: 'post-payments-cancel',
    },
  })
  .post('/payments/confirm', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentsModel.postPaymentsConfirmHeaders,
    body: 'ConfirmPaymentRequest',
    response: {
      200: 'ConfirmPaymentResponse',
      400: 'DefaultErrorResponseEntity',
      401: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Confirm payment',
      description:
        '    Confirms the payment using Strong Customer Authentication (SCA).\n\n    To confirm a payment you must make this request two times:\n\n    1. Make this request to initiate SCA and receive the WWW-Authenticate header.\n    2. After the user completes the SCA challenge, make this request again, including the updated WWW-Authenticate header.\n\n    The second response provides a redirection URL that guides the user to a payment success or failure page.\nFor more information, see our [documentation](https://docs.adyen.com/business-accounts/send-funds-ideal-integration).',
      operationId: 'post-payments-confirm',
    },
  })
  .post('/payments/details', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdealPaymentDetailsRequest',
    response: {
      200: 'PaymentDetailsResponse',
      400: 'DefaultErrorResponseEntity',
      422: 'DefaultErrorResponseEntity',
      500: 'DefaultErrorResponseEntity',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Retrieve payment details',
      description:
        'Returns the details of an open payment, which you must show to the user. Also provides a token required to [confirm](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/confirm) or [cancel](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/cancel) the payment.',
      operationId: 'post-payments-details',
    },
  })
