import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  PrivateWirelessGatewaySchema,
  PrivateWirelessGatewayStatusSchema,
} from '../../components/schemas'
import { PrivateWirelessGatewaysModel } from './model'

export const privateWirelessGateways = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    PrivateWirelessGateway: PrivateWirelessGatewaySchema,
    PrivateWirelessGatewayStatus: PrivateWirelessGatewayStatusSchema,
  })
  .get('/private_wireless_gateways', ({ query }) => { throw new Error('Not implemented') }, {
    query: PrivateWirelessGatewaysModel.getPrivateWirelessGatewaysQuery,
    response: {
      200: PrivateWirelessGatewaysModel.getPrivateWirelessGatewaysResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Private Wireless Gateways'],
      summary: 'Get all Private Wireless Gateways',
      description: 'Get all Private Wireless Gateways belonging to the user.',
      operationId: 'getPrivateWirelessGateways',
    },
  })
  .post('/private_wireless_gateways', ({ body }) => { throw new Error('Not implemented') }, {
    body: PrivateWirelessGatewaysModel.createPrivateWirelessGatewayBody,
    response: {
      202: PrivateWirelessGatewaysModel.createPrivateWirelessGatewayResponse202,
      422: 'Errors',
      default: 'Errors',
    },
    detail: {
      tags: ['Private Wireless Gateways'],
      summary: 'Create a Private Wireless Gateway',
      description:
        'Asynchronously create a Private Wireless Gateway for SIM cards for a previously created network.',
      operationId: 'createPrivateWirelessGateway',
    },
  })
  .get('/private_wireless_gateways/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrivateWirelessGatewaysModel.getPrivateWirelessGatewayParams,
    response: {
      200: PrivateWirelessGatewaysModel.getPrivateWirelessGatewayResponse200,
      404: 'Error',
      default: 'Errors',
    },
    detail: {
      tags: ['Private Wireless Gateways'],
      summary: 'Get a Private Wireless Gateway',
      description: 'Retrieve information about a Private Wireless Gateway.',
      operationId: 'getPrivateWirelessGateway',
    },
  })
  .delete('/private_wireless_gateways/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrivateWirelessGatewaysModel.deletePrivateWirelessGatewayParams,
    response: {
      200: PrivateWirelessGatewaysModel.deletePrivateWirelessGatewayResponse200,
      404: 'Error',
      default: 'Errors',
    },
    detail: {
      tags: ['Private Wireless Gateways'],
      summary: 'Delete a Private Wireless Gateway',
      description: 'Deletes the Private Wireless Gateway.',
      operationId: 'deletePrivateWirelessGateway',
    },
  })
