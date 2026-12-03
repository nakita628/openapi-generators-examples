import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
  PasswordErrorSchema,
  SecretSchema,
  ShopperSchema,
  ShopperIdSchema,
  ShopperStatusSchema,
  ShopperUpdateSchema,
  SubaccountCreateSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
    PasswordError: PasswordErrorSchema,
    Secret: SecretSchema,
    Shopper: ShopperSchema,
    ShopperId: ShopperIdSchema,
    ShopperStatus: ShopperStatusSchema,
    ShopperUpdate: ShopperUpdateSchema,
    SubaccountCreate: SubaccountCreateSchema,
  })
  .post('/v1/shoppers/subaccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountCreate',
    response: {
      200: 'ShopperId',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Create a Subaccount owned by the authenticated Reseller',
      operationId: 'createSubaccount',
    },
  })
  .get('/v1/shoppers/:shopperId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getParams,
    query: V1Model.getQuery,
    response: {
      200: 'Shopper',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Get details for the specified Shopper',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'get',
    },
  })
  .post('/v1/shoppers/:shopperId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateParams,
    body: 'ShopperUpdate',
    response: {
      200: 'ShopperId',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Update details for the specified Shopper',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'update',
    },
  })
  .delete('/v1/shoppers/:shopperId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteModuleParams,
    query: V1Model.deleteModuleQuery,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Request the deletion of a shopper profile',
      description:
        '<strong>Notes:</strong><ul><li>Shopper deletion is not supported in OTE</li><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'delete',
    },
  })
  .put('/v1/shoppers/:shopperId/factors/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.changePasswordParams,
    body: 'Secret',
    response: { 200: 'ShopperId', 400: 'PasswordError', 401: 'Error', 500: 'Error' },
    detail: {
      tags: ['v1'],
      summary: "Set subaccount's password",
      description:
        '<strong>Notes:</strong><ul><li>Password set is only supported by API Resellers setting subaccount passwords.</li><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'changePassword',
    },
  })
  .get('/v1/shoppers/:shopperId/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getStatusParams,
    query: V1Model.getStatusQuery,
    response: {
      200: 'ShopperStatus',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Get details for the specified Shopper',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**. **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'getStatus',
    },
  })
