import { Elysia, t } from 'elysia'
import {
  ClientScopeRepresentationSchema,
  MappingsRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
} from '../../components/schemas'
import { ClientScopesModel } from './model'

export const clientScopes = new Elysia()
  .model({
    ClientScopeRepresentation: ClientScopeRepresentationSchema,
    MappingsRepresentation: MappingsRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
  })
  .get('/:realm/client-scopes', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesParams,
    response: { '2XX': ClientScopesModel.getByRealmClientScopesResponse2XX },
    detail: {
      tags: ['Client Scopes'],
      summary:
        'Get client scopes belonging to the realm   Returns a list of client scopes belonging to the realm',
      operationId: 'getByRealmClientScopes',
    },
  })
  .post('/:realm/client-scopes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.postByRealmClientScopesParams,
    body: 'ClientScopeRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Create a new client scope   Client Scope’s name must be unique!',
      operationId: 'postByRealmClientScopes',
    },
  })
  .get('/:realm/client-scopes/:id1/protocol-mappers/models/:id2', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ProtocolMappersModelsById2Params,
    response: { '2XX': 'ProtocolMapperRepresentation' },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mapper by id',
      operationId: 'getByRealmClientScopesById1ProtocolMappersModelsById2',
    },
  })
  .put('/:realm/client-scopes/:id1/protocol-mappers/models/:id2', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.putByRealmClientScopesById1ProtocolMappersModelsById2Params,
    body: 'ProtocolMapperRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Update the mapper',
      operationId: 'putByRealmClientScopesById1ProtocolMappersModelsById2',
    },
  })
  .delete('/:realm/client-scopes/:id1/protocol-mappers/models/:id2', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.deleteByRealmClientScopesById1ProtocolMappersModelsById2Params,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Delete the mapper',
      operationId: 'deleteByRealmClientScopesById1ProtocolMappersModelsById2',
    },
  })
  .get('/:realm/client-scopes/:id1', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1Params,
    response: { '2XX': 'ClientScopeRepresentation' },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Get representation of the client scope',
      operationId: 'getByRealmClientScopesById1',
    },
  })
  .put('/:realm/client-scopes/:id1', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.putByRealmClientScopesById1Params,
    body: 'ClientScopeRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Update the client scope',
      operationId: 'putByRealmClientScopesById1',
    },
  })
  .delete('/:realm/client-scopes/:id1', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.deleteByRealmClientScopesById1Params,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Scopes'],
      summary: 'Delete the client scope',
      operationId: 'deleteByRealmClientScopesById1',
    },
  })
  .post('/:realm/client-scopes/:id1/protocol-mappers/add-models', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.postByRealmClientScopesById1ProtocolMappersAddModelsParams,
    body: ClientScopesModel.postByRealmClientScopesById1ProtocolMappersAddModelsBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Create multiple mappers',
      operationId: 'postByRealmClientScopesById1ProtocolMappersAddModels',
    },
  })
  .get('/:realm/client-scopes/:id1/protocol-mappers/models', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ProtocolMappersModelsParams,
    response: {
      '2XX': ClientScopesModel.getByRealmClientScopesById1ProtocolMappersModelsResponse2XX,
    },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mappers',
      operationId: 'getByRealmClientScopesById1ProtocolMappersModels',
    },
  })
  .post('/:realm/client-scopes/:id1/protocol-mappers/models', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.postByRealmClientScopesById1ProtocolMappersModelsParams,
    body: 'ProtocolMapperRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Create a mapper',
      operationId: 'postByRealmClientScopesById1ProtocolMappersModels',
    },
  })
  .get('/:realm/client-scopes/:id1/protocol-mappers/protocol/:protocol', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ProtocolMappersProtocolByProtocolParams,
    response: {
      '2XX':
        ClientScopesModel.getByRealmClientScopesById1ProtocolMappersProtocolByProtocolResponse2XX,
    },
    detail: {
      tags: ['Protocol Mappers'],
      summary: 'Get mappers by name for a specific protocol',
      operationId: 'getByRealmClientScopesById1ProtocolMappersProtocolByProtocol',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ScopeMappingsParams,
    response: { '2XX': 'MappingsRepresentation' },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get all scope mappings for the client',
      operationId: 'getByRealmClientScopesById1ScopeMappings',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ScopeMappingsClientsByClientParams,
    response: {
      '2XX': ClientScopesModel.getByRealmClientScopesById1ScopeMappingsClientsByClientResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get the roles associated with a client’s scope   Returns roles for the client.',
      operationId: 'getByRealmClientScopesById1ScopeMappingsClientsByClient',
    },
  })
  .post('/:realm/client-scopes/:id1/scope-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.postByRealmClientScopesById1ScopeMappingsClientsByClientParams,
    body: ClientScopesModel.postByRealmClientScopesById1ScopeMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Add client-level roles to the client’s scope',
      operationId: 'postByRealmClientScopesById1ScopeMappingsClientsByClient',
    },
  })
  .delete('/:realm/client-scopes/:id1/scope-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.deleteByRealmClientScopesById1ScopeMappingsClientsByClientParams,
    body: ClientScopesModel.deleteByRealmClientScopesById1ScopeMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Remove client-level roles from the client’s scope.',
      operationId: 'deleteByRealmClientScopesById1ScopeMappingsClientsByClient',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings/clients/:client/available', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ClientScopesModel.getByRealmClientScopesById1ScopeMappingsClientsByClientAvailableParams,
    response: {
      '2XX':
        ClientScopesModel.getByRealmClientScopesById1ScopeMappingsClientsByClientAvailableResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary:
        'The available client-level roles   Returns the roles for the client that can be associated with the client’s scope',
      operationId: 'getByRealmClientScopesById1ScopeMappingsClientsByClientAvailable',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings/clients/:client/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ClientScopesModel.getByRealmClientScopesById1ScopeMappingsClientsByClientCompositeParams,
    response: {
      '2XX':
        ClientScopesModel.getByRealmClientScopesById1ScopeMappingsClientsByClientCompositeResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary:
        'Get effective client roles   Returns the roles for the client that are associated with the client’s scope.',
      operationId: 'getByRealmClientScopesById1ScopeMappingsClientsByClientComposite',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ScopeMappingsRealmParams,
    response: { '2XX': ClientScopesModel.getByRealmClientScopesById1ScopeMappingsRealmResponse2XX },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles associated with the client’s scope',
      operationId: 'getByRealmClientScopesById1ScopeMappingsRealm',
    },
  })
  .post('/:realm/client-scopes/:id1/scope-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.postByRealmClientScopesById1ScopeMappingsRealmParams,
    body: ClientScopesModel.postByRealmClientScopesById1ScopeMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Add a set of realm-level roles to the client’s scope',
      operationId: 'postByRealmClientScopesById1ScopeMappingsRealm',
    },
  })
  .delete('/:realm/client-scopes/:id1/scope-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.deleteByRealmClientScopesById1ScopeMappingsRealmParams,
    body: ClientScopesModel.deleteByRealmClientScopesById1ScopeMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Remove a set of realm-level roles from the client’s scope',
      operationId: 'deleteByRealmClientScopesById1ScopeMappingsRealm',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings/realm/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ScopeMappingsRealmAvailableParams,
    response: {
      '2XX': ClientScopesModel.getByRealmClientScopesById1ScopeMappingsRealmAvailableResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary: 'Get realm-level roles that are available to attach to this client’s scope',
      operationId: 'getByRealmClientScopesById1ScopeMappingsRealmAvailable',
    },
  })
  .get('/:realm/client-scopes/:id1/scope-mappings/realm/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClientScopesModel.getByRealmClientScopesById1ScopeMappingsRealmCompositeParams,
    response: {
      '2XX': ClientScopesModel.getByRealmClientScopesById1ScopeMappingsRealmCompositeResponse2XX,
    },
    detail: {
      tags: ['Scope Mappings'],
      summary:
        'Get effective realm-level roles associated with the client’s scope   What this does is recurse  any composite roles associated with the client’s scope and adds the roles to this lists.',
      operationId: 'getByRealmClientScopesById1ScopeMappingsRealmComposite',
    },
  })
