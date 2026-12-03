import { Elysia, t } from 'elysia'
import {
  ClientScopeRepresentationSchema,
  ProtocolMapperRepresentationSchema,
} from '../../components/schemas'
import { DefaultOptionalClientScopesModel } from './model'

export const defaultOptionalClientScopes = new Elysia()
  .model({
    ClientScopeRepresentation: ClientScopeRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
  })
  .get('/:realm/default-optional-client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: DefaultOptionalClientScopesModel.getByRealmDefaultOptionalClientScopesParams,
    response: {
      '2XX': DefaultOptionalClientScopesModel.getByRealmDefaultOptionalClientScopesResponse2XX,
    },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get realm optional client scopes.',
      operationId: 'getByRealmDefaultOptionalClientScopes',
    },
  })
  .put('/:realm/default-optional-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DefaultOptionalClientScopesModel.putByRealmDefaultOptionalClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'putByRealmDefaultOptionalClientScopesByClientScopeId',
    },
  })
  .delete('/:realm/default-optional-client-scopes/:clientScopeId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      DefaultOptionalClientScopesModel.deleteByRealmDefaultOptionalClientScopesByClientScopeIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      operationId: 'deleteByRealmDefaultOptionalClientScopesByClientScopeId',
    },
  })
