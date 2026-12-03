import { Elysia } from 'elysia'
import {
  MacAddressSchema,
  MacAddressPartialSchema,
  MacAddressRequestSchema,
  MacAddressRequestPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { MacsModel } from './model'

export const macs = new Elysia()
  .model({
    MacAddress: MacAddressSchema,
    MacAddressPartial: MacAddressPartialSchema,
    MacAddressRequest: MacAddressRequestSchema,
    MacAddressRequestPartial: MacAddressRequestPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/macs', ({ query }) => { throw new Error('Not implemented') }, {
    query: MacsModel.macs_listQuery,
    response: {
      200: MacsModel.macs_listResponse200,
      400: MacsModel.macs_listResponse400,
      401: MacsModel.macs_listResponse401,
      403: MacsModel.macs_listResponse403,
    },
    detail: {
      tags: ['macs'],
      description: 'List all mac addresses managed by the authorized customer.',
      operationId: 'macs_list',
    },
  })
  .post('/macs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MacAddressRequest',
    response: {
      201: 'MacAddress',
      400: MacsModel.macs_createResponse400,
      401: MacsModel.macs_createResponse401,
      403: MacsModel.macs_createResponse403,
    },
    detail: { tags: ['macs'], description: 'Register a mac address.', operationId: 'macs_create' },
  })
  .get('/macs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MacsModel.macs_readParams,
    response: {
      200: 'MacAddress',
      401: MacsModel.macs_readResponse401,
      403: MacsModel.macs_readResponse403,
      404: MacsModel.macs_readResponse404,
    },
    detail: {
      tags: ['macs'],
      description: "Get a single mac address by it's id.",
      operationId: 'macs_read',
    },
  })
  .delete('/macs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MacsModel.macs_destroyParams,
    response: {
      200: 'MacAddress',
      400: MacsModel.macs_destroyResponse400,
      401: MacsModel.macs_destroyResponse401,
      403: MacsModel.macs_destroyResponse403,
      404: MacsModel.macs_destroyResponse404,
    },
    detail: { tags: ['macs'], description: 'Remove a mac address.', operationId: 'macs_destroy' },
  })
