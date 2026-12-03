import { Elysia } from 'elysia'
import {
  ElementSchema,
  ErrorSchema,
  PaymentServiceSchema,
  PaymentServicesSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PaymentservicesModel } from './model'

export const paymentservices = new Elysia()
  .model({
    Element: ElementSchema,
    Error: ErrorSchema,
    PaymentService: PaymentServiceSchema,
    PaymentServices: PaymentServicesSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/PaymentServices', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PaymentservicesModel.getPaymentServicesHeaders,
    response: { 200: 'PaymentServices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves payment services',
      operationId: 'getPaymentServices',
      security: [{ OAuth2: ['paymentservices'] }],
    },
  })
  .put('/PaymentServices', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentservicesModel.createPaymentServiceHeaders,
    body: 'PaymentServices',
    response: { 200: 'PaymentServices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a payment service',
      operationId: 'createPaymentService',
      security: [{ OAuth2: ['paymentservices'] }],
    },
  })
