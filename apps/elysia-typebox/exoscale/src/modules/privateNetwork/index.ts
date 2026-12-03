import { Elysia } from 'elysia'
import {
  LabelsSchema,
  OperationSchema,
  PrivateNetworkSchema,
  PrivateNetworkLeaseSchema,
  PrivateNetworkOptionsSchema,
} from '../../components/schemas'
import { PrivateNetworkModel } from './model'

export const privateNetwork = new Elysia()
  .model({
    Labels: LabelsSchema,
    Operation: OperationSchema,
    PrivateNetwork: PrivateNetworkSchema,
    PrivateNetworkLease: PrivateNetworkLeaseSchema,
    PrivateNetworkOptions: PrivateNetworkOptionsSchema,
  })
  .get('/private-network', () => { throw new Error('Not implemented') }, {
    response: { 200: PrivateNetworkModel.listPrivateNetworksResponse200 },
    detail: {
      tags: ['private-network'],
      summary: 'List Private Networks',
      operationId: 'list-private-networks',
    },
  })
  .post('/private-network', ({ body }) => { throw new Error('Not implemented') }, {
    body: PrivateNetworkModel.createPrivateNetworkBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['private-network'],
      summary: 'Create a Private Network',
      operationId: 'create-private-network',
    },
  })
  .get('/private-network/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrivateNetworkModel.getPrivateNetworkParams,
    response: { 200: 'PrivateNetwork' },
    detail: {
      tags: ['private-network'],
      summary: 'Retrieve Private Network details',
      operationId: 'get-private-network',
    },
  })
  .put('/private-network/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrivateNetworkModel.updatePrivateNetworkParams,
    body: PrivateNetworkModel.updatePrivateNetworkBody,
    response: { 200: 'Operation' },
    detail: {
      tags: ['private-network'],
      summary: 'Update a Private Network',
      operationId: 'update-private-network',
    },
  })
  .delete('/private-network/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrivateNetworkModel.deletePrivateNetworkParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['private-network'],
      summary: 'Delete a Private Network',
      operationId: 'delete-private-network',
    },
  })
  .delete('/private-network/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrivateNetworkModel.resetPrivateNetworkFieldParams,
    response: { 200: 'Operation' },
    detail: {
      tags: ['private-network'],
      summary: 'Reset Private Network field',
      operationId: 'reset-private-network-field',
    },
  })
