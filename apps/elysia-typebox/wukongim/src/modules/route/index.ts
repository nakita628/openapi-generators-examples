import { Elysia } from 'elysia'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../../components/schemas'
import { RouteModel } from './model'

export const route = new Elysia()
  .model({
    BatchIMAddressResponse: BatchIMAddressResponseSchema,
    IMAddressResponse: IMAddressResponseSchema,
  })
  .get('/route', ({ query }) => { throw new Error('Not implemented') }, {
    query: RouteModel.getRouteQuery,
    response: { 200: 'IMAddressResponse' },
    detail: {
      tags: ['Route'],
      summary: 'Get User IM Address',
      description: 'Get the IM connection address for users',
      operationId: 'getRoute',
    },
  })
  .post('/route/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RouteModel.postRouteBatchQuery,
    body: RouteModel.postRouteBatchBody,
    response: { 200: RouteModel.postRouteBatchResponse200 },
    detail: {
      tags: ['Route'],
      summary: 'Batch Get User IM Addresses',
      description: 'Get IM connection addresses for multiple users',
      operationId: 'postRouteBatch',
    },
  })
