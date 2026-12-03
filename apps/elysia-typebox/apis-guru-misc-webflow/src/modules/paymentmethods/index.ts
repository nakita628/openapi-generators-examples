import { Elysia } from 'elysia'
import {
  EmptySchema,
  ErrorSchema,
  PatchPaymentMethodIdSchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PostPaymentMethodsSchema,
} from '../../components/schemas'
import { PaymentmethodsModel } from './model'

export const paymentmethods = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PatchPaymentMethodId: PatchPaymentMethodIdSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethods: PaymentMethodsSchema,
    PostPaymentMethods: PostPaymentMethodsSchema,
  })
  .get('/paymentMethods', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentmethodsModel.getPaymentMethodsQuery,
    response: {
      200: 'PaymentMethods',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getPaymentMethods',
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:read'] }],
    },
  })
  .post('/paymentMethods', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentmethodsModel.postPaymentMethodsHeaders,
    body: 'PostPaymentMethods',
    response: {
      200: 'PaymentMethod',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'postPaymentMethods',
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:write'] }],
    },
  })
  .options('/paymentMethods', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsPaymentMethods' },
  })
  .get('/paymentMethods/:paymentMethodId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentmethodsModel.getPaymentMethodsByPaymentMethodIdParams,
    response: {
      200: 'PaymentMethod',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getPaymentMethodsByPaymentMethodId',
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:read'] }],
    },
  })
  .delete('/paymentMethods/:paymentMethodId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentmethodsModel.deletePaymentMethodsByPaymentMethodIdParams,
    response: {
      200: 'PaymentMethod',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'deletePaymentMethodsByPaymentMethodId',
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:read'] }],
    },
  })
  .options('/paymentMethods/:paymentMethodId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentmethodsModel.optionsPaymentMethodsByPaymentMethodIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsPaymentMethodsByPaymentMethodId' },
  })
  .patch('/paymentMethods/:paymentMethodId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PaymentmethodsModel.patchPaymentMethodsByPaymentMethodIdParams,
    headers: PaymentmethodsModel.patchPaymentMethodsByPaymentMethodIdHeaders,
    body: 'PatchPaymentMethodId',
    response: {
      200: 'PaymentMethod',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'patchPaymentMethodsByPaymentMethodId',
      security: [{ OAuth2: ['api.lucidtech.ai/paymentmethods:write'] }],
    },
  })
