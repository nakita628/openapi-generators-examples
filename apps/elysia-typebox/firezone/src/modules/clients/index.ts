import { Elysia, t } from 'elysia'
import {
  ClientSchema,
  ClientPutSchema,
  ClientPutRequestSchema,
  ClientResponseSchema,
  ClientsResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({
    Client: ClientSchema,
    ClientPut: ClientPutSchema,
    ClientPutRequest: ClientPutRequestSchema,
    ClientResponse: ClientResponseSchema,
    ClientsResponse: ClientsResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/clients/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.PortalAPIClientControllerShowParams,
    response: {
      200: 'ClientResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'Show Client',
      operationId: 'PortalAPI.ClientController.show',
    },
  })
  .put('/clients/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.PortalAPIClientControllerUpdateParams,
    body: 'ClientPutRequest',
    response: {
      200: 'ClientResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'Update Client',
      operationId: 'PortalAPI.ClientController.update',
    },
  })
  .delete('/clients/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.PortalAPIClientControllerDeleteParams,
    response: {
      200: 'ClientResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'Delete a Client',
      operationId: 'PortalAPI.ClientController.delete',
    },
  })
  .patch('/clients/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.PortalAPIClientControllerUpdate2Params,
    body: 'ClientPutRequest',
    response: {
      200: 'ClientResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      422: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'Update Client',
      operationId: 'PortalAPI.ClientController.update (2)',
    },
  })
  .put('/clients/:id/verify', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.PortalAPIClientControllerVerifyParams,
    response: {
      200: 'ClientResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'Verify Client',
      operationId: 'PortalAPI.ClientController.verify',
    },
  })
  .put('/clients/:id/unverify', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.PortalAPIClientControllerUnverifyParams,
    response: {
      200: 'ClientResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'Unverify Client',
      operationId: 'PortalAPI.ClientController.unverify',
    },
  })
  .get('/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.PortalAPIClientControllerIndexQuery,
    response: {
      200: 'ClientsResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Clients'],
      summary: 'List Clients',
      operationId: 'PortalAPI.ClientController.index',
    },
  })
