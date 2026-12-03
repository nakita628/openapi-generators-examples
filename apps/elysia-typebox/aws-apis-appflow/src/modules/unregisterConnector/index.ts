import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UnregisterConnectorResponseSchema,
} from '../../components/schemas'
import { UnregisterConnectorModel } from './model'

export const unregisterConnector = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UnregisterConnectorResponse: UnregisterConnectorResponseSchema,
  })
  .post('/unregister-connector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnregisterConnectorModel.UnregisterConnectorHeaders,
    body: UnregisterConnectorModel.UnregisterConnectorBody,
    response: {
      200: 'UnregisterConnectorResponse',
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Unregisters the custom connector registered in your account that matches the connector label provided in the request.',
      operationId: 'UnregisterConnector',
    },
  })
