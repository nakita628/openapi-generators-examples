import { Elysia, t } from 'elysia'
import {
  ClientInitialAccessCreatePresentationSchema,
  ClientInitialAccessPresentationSchema,
} from '../../components/schemas'
import { ClientsInitialAccessModel } from './model'

export const clientsInitialAccess = new Elysia()
  .model({
    ClientInitialAccessCreatePresentation: ClientInitialAccessCreatePresentationSchema,
    ClientInitialAccessPresentation: ClientInitialAccessPresentationSchema,
  })
  .get('/:realm/clients-initial-access', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsInitialAccessModel.getByRealmClientsInitialAccessParams,
    response: { '2XX': ClientsInitialAccessModel.getByRealmClientsInitialAccessResponse2XX },
    detail: { tags: ['Client Initial Access'], operationId: 'getByRealmClientsInitialAccess' },
  })
  .post('/:realm/clients-initial-access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientsInitialAccessModel.postByRealmClientsInitialAccessParams,
    body: 'ClientInitialAccessCreatePresentation',
    response: { '2XX': 'ClientInitialAccessPresentation' },
    detail: {
      tags: ['Client Initial Access'],
      summary: 'Create a new initial access token.',
      operationId: 'postByRealmClientsInitialAccess',
    },
  })
  .delete('/:realm/clients-initial-access/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientsInitialAccessModel.deleteByRealmClientsInitialAccessByIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Initial Access'],
      operationId: 'deleteByRealmClientsInitialAccessById',
    },
  })
