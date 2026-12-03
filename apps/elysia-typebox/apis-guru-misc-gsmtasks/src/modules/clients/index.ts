import { Elysia, t } from 'elysia'
import { ClientSchema, PatchedClientSchema } from '../../components/schemas'
import { ClientsModel } from './model'

export const clients = new Elysia()
  .model({ Client: ClientSchema, PatchedClient: PatchedClientSchema })
  .get('/clients', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.clients_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['clients'], operationId: 'clients_list', security: [{ tokenAuth: [] }] },
  })
  .post('/clients', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ClientsModel.clients_createQuery,
    body: 'Client',
    response: { 201: t.Void() },
    detail: { tags: ['clients'], operationId: 'clients_create', security: [{ tokenAuth: [] }] },
  })
  .get('/clients/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.clients_retrieveParams,
    query: ClientsModel.clients_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['clients'], operationId: 'clients_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/clients/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.clients_updateParams,
    query: ClientsModel.clients_updateQuery,
    body: 'Client',
    response: { 200: t.Void() },
    detail: { tags: ['clients'], operationId: 'clients_update', security: [{ tokenAuth: [] }] },
  })
  .patch('/clients/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ClientsModel.clients_partial_updateParams,
    query: ClientsModel.clients_partial_updateQuery,
    body: 'PatchedClient',
    response: { 200: t.Void() },
    detail: {
      tags: ['clients'],
      operationId: 'clients_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
