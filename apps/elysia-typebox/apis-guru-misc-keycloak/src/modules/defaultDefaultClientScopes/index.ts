import { Elysia, t } from 'elysia'
import {
  ClientScopeRepresentationSchema,
  ProtocolMapperRepresentationSchema,
} from '../../components/schemas'
import { DefaultDefaultClientScopesModel } from './model'

export const defaultDefaultClientScopes = new Elysia()
  .model({
    ClientScopeRepresentation: ClientScopeRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
  })
  .get('/:realm/default-default-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefaultDefaultClientScopesModel.getByRealmDefaultDefaultClientScopesParams,
    response: {
      '2XX': DefaultDefaultClientScopesModel.getByRealmDefaultDefaultClientScopesResponse2XX,
    },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get realm default client scopes.',
      operationId: 'getByRealmDefaultDefaultClientScopes',
    },
  })
  .put('/:realm/default-default-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DefaultDefaultClientScopesModel.putByRealmDefaultDefaultClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'putByRealmDefaultDefaultClientScopesByClientScopeId',
    },
  })
  .delete('/:realm/default-default-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DefaultDefaultClientScopesModel.deleteByRealmDefaultDefaultClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'deleteByRealmDefaultDefaultClientScopesByClientScopeId',
    },
  })
