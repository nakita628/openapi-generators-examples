import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LinkSchema,
  LinksSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PatchOrganizationRequestSchema,
  PostOrganizationRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  SecretKeysSchema,
  SecretKeysResponseSchema,
  SecretsSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { OrgsModel } from './model'

export const orgs = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    Organization: OrganizationSchema,
    Organizations: OrganizationsSchema,
    PatchOrganizationRequest: PatchOrganizationRequestSchema,
    PostOrganizationRequest: PostOrganizationRequestSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    SecretKeys: SecretKeysSchema,
    SecretKeysResponse: SecretKeysResponseSchema,
    Secrets: SecretsSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/orgs', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OrgsModel.GetOrgsQuery,
    headers: OrgsModel.GetOrgsHeaders,
    response: { 200: 'Organizations', default: 'Error' },
    detail: { tags: ['Organizations'], summary: 'List all organizations', operationId: 'GetOrgs' },
  })
  .post('/orgs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrgsModel.PostOrgsHeaders,
    body: 'PostOrganizationRequest',
    response: { 201: 'Organization', default: 'Error' },
    detail: { tags: ['Organizations'], summary: 'Create an organization', operationId: 'PostOrgs' },
  })
  .get('/orgs/:orgID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDParams,
    headers: OrgsModel.GetOrgsIDHeaders,
    response: { 200: 'Organization', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Retrieve an organization',
      operationId: 'GetOrgsID',
    },
  })
  .delete('/orgs/:orgID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDParams,
    headers: OrgsModel.DeleteOrgsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Delete an organization',
      operationId: 'DeleteOrgsID',
    },
  })
  .patch('/orgs/:orgID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PatchOrgsIDParams,
    headers: OrgsModel.PatchOrgsIDHeaders,
    body: 'PatchOrganizationRequest',
    response: { 200: 'Organization', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Update an organization',
      operationId: 'PatchOrgsID',
    },
  })
  .get('/orgs/:orgID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDMembersParams,
    headers: OrgsModel.GetOrgsIDMembersHeaders,
    response: { 200: 'ResourceMembers', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'List all members of an organization',
      operationId: 'GetOrgsIDMembers',
    },
  })
  .post('/orgs/:orgID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PostOrgsIDMembersParams,
    headers: OrgsModel.PostOrgsIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceMember', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Add a member to an organization',
      operationId: 'PostOrgsIDMembers',
    },
  })
  .delete('/orgs/:orgID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDMembersIDParams,
    headers: OrgsModel.DeleteOrgsIDMembersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove a member from an organization',
      operationId: 'DeleteOrgsIDMembersID',
    },
  })
  .get('/orgs/:orgID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDOwnersParams,
    headers: OrgsModel.GetOrgsIDOwnersHeaders,
    response: { 200: 'ResourceOwners', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'List all owners of an organization',
      operationId: 'GetOrgsIDOwners',
    },
  })
  .post('/orgs/:orgID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PostOrgsIDOwnersParams,
    headers: OrgsModel.PostOrgsIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceOwner', default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Add an owner to an organization',
      operationId: 'PostOrgsIDOwners',
    },
  })
  .delete('/orgs/:orgID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.DeleteOrgsIDOwnersIDParams,
    headers: OrgsModel.DeleteOrgsIDOwnersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Organizations'],
      summary: 'Remove an owner from an organization',
      operationId: 'DeleteOrgsIDOwnersID',
    },
  })
  .get('/orgs/:orgID/secrets', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.GetOrgsIDSecretsParams,
    headers: OrgsModel.GetOrgsIDSecretsHeaders,
    response: { 200: 'SecretKeysResponse', default: 'Error' },
    detail: {
      tags: ['Secrets', 'Organizations'],
      summary: 'List all secret keys for an organization',
      operationId: 'GetOrgsIDSecrets',
    },
  })
  .patch('/orgs/:orgID/secrets', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PatchOrgsIDSecretsParams,
    headers: OrgsModel.PatchOrgsIDSecretsHeaders,
    body: 'Secrets',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Secrets', 'Organizations'],
      summary: 'Update secrets in an organization',
      operationId: 'PatchOrgsIDSecrets',
    },
  })
  .post('/orgs/:orgID/secrets/delete', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.PostOrgsIDSecretsParams,
    headers: OrgsModel.PostOrgsIDSecretsHeaders,
    body: 'SecretKeys',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Secrets', 'Organizations'],
      summary: 'Delete secrets from an organization',
      operationId: 'PostOrgsIDSecrets',
    },
  })
