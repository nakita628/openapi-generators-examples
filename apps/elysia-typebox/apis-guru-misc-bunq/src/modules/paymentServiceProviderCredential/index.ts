import { Elysia } from 'elysia'
import {
  BunqIdSchema,
  ErrorSchema,
  PaymentServiceProviderCredentialSchema,
  PaymentServiceProviderCredentialCreateSchema,
  PaymentServiceProviderCredentialReadSchema,
  PermittedDeviceSchema,
} from '../../components/schemas'
import { PaymentServiceProviderCredentialModel } from './model'

export const paymentServiceProviderCredential = new Elysia()
  .model({
    BunqId: BunqIdSchema,
    Error: ErrorSchema,
    PaymentServiceProviderCredential: PaymentServiceProviderCredentialSchema,
    PaymentServiceProviderCredentialCreate: PaymentServiceProviderCredentialCreateSchema,
    PaymentServiceProviderCredentialRead: PaymentServiceProviderCredentialReadSchema,
    PermittedDevice: PermittedDeviceSchema,
  })
  .post('/payment-service-provider-credential', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentServiceProviderCredentialModel.CREATE_PaymentServiceProviderCredentialHeaders,
    body: 'PaymentServiceProviderCredential',
    response: {
      200: 'PaymentServiceProviderCredentialCreate',
      400: PaymentServiceProviderCredentialModel.CREATE_PaymentServiceProviderCredentialResponse400,
    },
    detail: {
      tags: ['payment-service-provider-credential'],
      description: 'Register a Payment Service Provider and provide credentials',
      operationId: 'CREATE_PaymentServiceProviderCredential',
    },
  })
  .get('/payment-service-provider-credential/:itemId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentServiceProviderCredentialModel.READ_PaymentServiceProviderCredentialParams,
    headers: PaymentServiceProviderCredentialModel.READ_PaymentServiceProviderCredentialHeaders,
    response: {
      200: 'PaymentServiceProviderCredentialRead',
      400: PaymentServiceProviderCredentialModel.READ_PaymentServiceProviderCredentialResponse400,
    },
    detail: {
      tags: ['payment-service-provider-credential'],
      description: 'Register a Payment Service Provider and provide credentials',
      operationId: 'READ_PaymentServiceProviderCredential',
    },
  })
