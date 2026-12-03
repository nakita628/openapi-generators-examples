import { Elysia } from 'elysia'
import {
  AddressSchema,
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotAllowedSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CountryOrNullSchema,
  CurrencySchema,
  CurrencyOrNullSchema,
  CustomerBaseObjectSchema,
  CustomerBillingConfigurationSchema,
  CustomerBillingConfigurationObjectSchema,
  CustomerMetadataSchema,
  InvoiceBaseObjectSchema,
  PaginationMetaSchema,
  PaymentMethodReferenceSchema,
  PaymentRequestSchema,
  PaymentRequestCreateInputSchema,
  PaymentRequestObjectSchema,
  PaymentRequestsPaginatedSchema,
  PaymentTermObjectSchema,
  TimezoneSchema,
  TimezoneOrNullSchema,
} from '../../components/schemas'
import { PaymentRequestsModel } from './model'

export const paymentRequests = new Elysia()
  .model({
    Address: AddressSchema,
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotAllowed: ApiErrorNotAllowedSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    CountryOrNull: CountryOrNullSchema,
    Currency: CurrencySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    CustomerBaseObject: CustomerBaseObjectSchema,
    CustomerBillingConfiguration: CustomerBillingConfigurationSchema,
    CustomerBillingConfigurationObject: CustomerBillingConfigurationObjectSchema,
    CustomerMetadata: CustomerMetadataSchema,
    InvoiceBaseObject: InvoiceBaseObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    PaymentRequest: PaymentRequestSchema,
    PaymentRequestCreateInput: PaymentRequestCreateInputSchema,
    PaymentRequestObject: PaymentRequestObjectSchema,
    PaymentRequestsPaginated: PaymentRequestsPaginatedSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    Timezone: TimezoneSchema,
    TimezoneOrNull: TimezoneOrNullSchema,
  })
  .get('/payment_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentRequestsModel.findAllPaymentRequestsQuery,
    response: {
      200: 'PaymentRequestsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['payment_requests'],
      summary: 'List all payment requests',
      description: 'This endpoint is used to list all existing payment requests.',
      operationId: 'findAllPaymentRequests',
    },
  })
  .post('/payment_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentRequestCreateInput',
    response: {
      200: 'PaymentRequest',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      405: 'ApiErrorNotAllowed',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['payment_requests'],
      summary: 'Create a payment request',
      description:
        'This endpoint is used to create a payment request to collect the payment of the overdue invoices of a customer.\nThis is a premium feature.',
      operationId: 'createPaymentRequest',
    },
  })
  .get('/payment_requests/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentRequestsModel.findPaymentRequestParams,
    response: {
      200: 'PaymentRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['payment_requests'],
      summary: 'Retrieve a payment request',
      description: 'This endpoint retrieves a specific payment request by its ID.',
      operationId: 'findPaymentRequest',
    },
  })
