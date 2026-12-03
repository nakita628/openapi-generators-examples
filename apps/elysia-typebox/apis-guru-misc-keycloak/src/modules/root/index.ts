import { Elysia, t } from 'elysia'
import {
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  ClientRepresentationSchema,
  ClientScopeRepresentationSchema,
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  MemoryInfoRepresentationSchema,
  MultivaluedHashMapSchema,
  PasswordPolicyTypeRepresentationSchema,
  PolicyRepresentationSchema,
  ProfileInfoRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  RealmRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
  RolesRepresentationSchema,
  ScopeMappingRepresentationSchema,
  ScopeRepresentationSchema,
  ServerInfoRepresentationSchema,
  SystemInfoRepresentationSchema,
  UserConsentRepresentationSchema,
  UserFederationMapperRepresentationSchema,
  UserFederationProviderRepresentationSchema,
  UserRepresentationSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    AuthenticationExecutionExportRepresentation: AuthenticationExecutionExportRepresentationSchema,
    AuthenticationFlowRepresentation: AuthenticationFlowRepresentationSchema,
    AuthenticatorConfigRepresentation: AuthenticatorConfigRepresentationSchema,
    ClientRepresentation: ClientRepresentationSchema,
    ClientScopeRepresentation: ClientScopeRepresentationSchema,
    CredentialRepresentation: CredentialRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GroupRepresentation: GroupRepresentationSchema,
    IdentityProviderMapperRepresentation: IdentityProviderMapperRepresentationSchema,
    IdentityProviderRepresentation: IdentityProviderRepresentationSchema,
    MemoryInfoRepresentation: MemoryInfoRepresentationSchema,
    MultivaluedHashMap: MultivaluedHashMapSchema,
    PasswordPolicyTypeRepresentation: PasswordPolicyTypeRepresentationSchema,
    PolicyRepresentation: PolicyRepresentationSchema,
    ProfileInfoRepresentation: ProfileInfoRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
    RealmRepresentation: RealmRepresentationSchema,
    RequiredActionProviderRepresentation: RequiredActionProviderRepresentationSchema,
    ResourceRepresentation: ResourceRepresentationSchema,
    ResourceServerRepresentation: ResourceServerRepresentationSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
    RolesRepresentation: RolesRepresentationSchema,
    ScopeMappingRepresentation: ScopeMappingRepresentationSchema,
    ScopeRepresentation: ScopeRepresentationSchema,
    ServerInfoRepresentation: ServerInfoRepresentationSchema,
    SystemInfoRepresentation: SystemInfoRepresentationSchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserFederationMapperRepresentation: UserFederationMapperRepresentationSchema,
    UserFederationProviderRepresentation: UserFederationProviderRepresentationSchema,
    UserRepresentation: UserRepresentationSchema,
  })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { '2XX': 'ServerInfoRepresentation' },
    detail: {
      tags: ['Root'],
      summary:
        'Get themes, social providers, auth providers, and event listeners available on this server',
      operationId: 'get',
    },
  })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RealmRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Import a realm   Imports a realm from a full representation of that realm.',
      operationId: 'post',
    },
  })
  .get('/:realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.getByRealmParams,
    response: { '2XX': 'RealmRepresentation' },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Get the top-level representation of the realm   It will not include nested information like User and Client representations.',
      operationId: 'getByRealm',
    },
  })
  .put('/:realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.putByRealmParams,
    body: 'RealmRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary:
        'Update the top-level information of the realm   Any user, roles or client information in the representation  will be ignored.',
      operationId: 'putByRealm',
    },
  })
  .delete('/:realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.deleteByRealmParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Realms Admin'], summary: 'Delete the realm', operationId: 'deleteByRealm' },
  })
