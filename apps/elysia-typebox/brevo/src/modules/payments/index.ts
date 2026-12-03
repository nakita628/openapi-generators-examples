import { Elysia, t } from 'elysia'
import {
  CartSchema,
  ConfigurationSchema,
  ErrorModelSchema,
  NotificationSchema,
} from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({
    Cart: CartSchema,
    Configuration: ConfigurationSchema,
    ErrorModel: ErrorModelSchema,
    Notification: NotificationSchema,
  })
  .post('/payments/requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: PaymentsModel.createPaymentRequestBody,
    response: {
      201: PaymentsModel.createPaymentRequestResponse201,
      400: PaymentsModel.createPaymentRequestResponse400,
      401: PaymentsModel.createPaymentRequestResponse401,
      403: 'ErrorModel',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Create a payment request',
      description:
        'Create a new payment request for a Brevo contact. The request requires a reference (displayed on the payment page), a contact ID, and a cart with currency and amount in cents. You can optionally configure a custom success redirect URL and enable email notifications with reminders. Returns the payment request ID and its public payment URL. A `403` error is returned if Brevo Payments is not activated or the account is not validated.',
      operationId: 'createPaymentRequest',
    },
  })
  .get('/payments/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.getPaymentRequestParams,
    response: {
      200: PaymentsModel.getPaymentRequestResponse200,
      400: PaymentsModel.getPaymentRequestResponse400,
      401: PaymentsModel.getPaymentRequestResponse401,
      403: 'ErrorModel',
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Get payment request details',
      description:
        'Retrieve the details of a specific payment request by its ID. The response includes the reference, status (created, sent, reminderSent, or paid), cart details, notification configuration, contact ID, and the number of reminders sent. Returns a `404` error if no payment request matches the provided ID.',
      operationId: 'getPaymentRequest',
    },
  })
  .delete('/payments/requests/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.deletePaymentRequestParams,
    response: {
      204: t.Void(),
      401: PaymentsModel.deletePaymentRequestResponse401,
      403: 'ErrorModel',
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Payments'],
      summary: 'Delete a payment request.',
      description:
        'Delete a payment request by its UUID. Once deleted, the payment request can no longer be accessed or paid. Returns a `404` error if no payment request matches the provided ID, and a `403` error if Brevo Payments is not activated or the account is not validated.',
      operationId: 'deletePaymentRequest',
    },
  })
