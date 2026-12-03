import { Elysia, t } from 'elysia'
import {
  ClientRepresentationSchema,
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  IdentityProviderRepresentationSchema,
  PartialImportRepresentationSchema,
  PolicyRepresentationSchema,
  ProtocolMapperRepresentationSchema,
  ResourceRepresentationSchema,
  ResourceServerRepresentationSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
  RolesRepresentationSchema,
  ScopeRepresentationSchema,
  UserConsentRepresentationSchema,
  UserRepresentationSchema,
} from '../../components/schemas'
import { PartialimportModel } from './model'

export const partialimport = new Elysia()
  .model({
    ClientRepresentation: ClientRepresentationSchema,
    CredentialRepresentation: CredentialRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GroupRepresentation: GroupRepresentationSchema,
    IdentityProviderRepresentation: IdentityProviderRepresentationSchema,
    PartialImportRepresentation: PartialImportRepresentationSchema,
    PolicyRepresentation: PolicyRepresentationSchema,
    ProtocolMapperRepresentation: ProtocolMapperRepresentationSchema,
    ResourceRepresentation: ResourceRepresentationSchema,
    ResourceServerRepresentation: ResourceServerRepresentationSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
    RolesRepresentation: RolesRepresentationSchema,
    ScopeRepresentation: ScopeRepresentationSchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserRepresentation: UserRepresentationSchema,
  })
  .post('/:realm/partialImport', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PartialimportModel.postByRealmPartialImportParams,
    body: 'PartialImportRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Partial import from a JSON file to an existing realm.',
      operationId: 'postByRealmPartialImport',
    },
  })
