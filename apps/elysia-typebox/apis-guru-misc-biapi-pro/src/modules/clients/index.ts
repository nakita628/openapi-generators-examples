import { Elysia } from 'elysia'
import { ClientSchema, FileSchema } from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({ Client: ClientSchema, File: FileSchema })
  .get('/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.getClientsQuery,
    response: { 200: ClientsModel.getClientsResponse200 },
    detail: { tags: ['Administration'], summary: 'List clients', operationId: 'getClients' },
  })
  .post('/clients', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.postClientsQuery,
    body: ClientsModel.postClientsBody,
    response: { 200: 'Client' },
    detail: { tags: ['Administration'], summary: 'Create a client', operationId: 'postClients' },
  })
  .get('/clients/:id_client', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.getClientsById_clientParams,
    query: ClientsModel.getClientsById_clientQuery,
    response: { 200: 'Client' },
    detail: {
      tags: ['Administration'],
      summary: 'Get information about a client',
      description:
        'If you use the manage_token or a configuration token, you will get also the client secret.<br><br>',
      operationId: 'getClientsById_client',
    },
  })
  .put('/clients/:id_client', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.putClientsById_clientParams,
    query: ClientsModel.putClientsById_clientQuery,
    body: ClientsModel.putClientsById_clientBody,
    response: { 200: 'Client' },
    detail: {
      tags: ['Administration'],
      summary: 'Update a client',
      operationId: 'putClientsById_client',
    },
  })
  .delete('/clients/:id_client', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteClientsById_clientParams,
    query: ClientsModel.deleteClientsById_clientQuery,
    response: { 200: 'Client' },
    detail: {
      tags: ['Administration'],
      summary: 'Delete a client',
      operationId: 'deleteClientsById_client',
    },
  })
  .post('/clients/:id_client/logo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.postClientsById_clientLogoParams,
    query: ClientsModel.postClientsById_clientLogoQuery,
    response: { 200: 'File' },
    detail: {
      tags: ['Administration'],
      summary: 'Update the client logo',
      operationId: 'postClientsById_clientLogo',
    },
  })
  .delete('/clients/:id_client/logo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.deleteClientsById_clientLogoParams,
    query: ClientsModel.deleteClientsById_clientLogoQuery,
    response: { 200: 'File' },
    detail: {
      tags: ['Administration'],
      summary: 'Delete the client logo',
      operationId: 'deleteClientsById_clientLogo',
    },
  })
