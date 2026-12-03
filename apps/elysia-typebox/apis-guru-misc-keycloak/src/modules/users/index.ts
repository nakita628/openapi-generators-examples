import { Elysia, t } from 'elysia'
import {
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  MappingsRepresentationSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
  UserConsentRepresentationSchema,
  UserRepresentationSchema,
  UserSessionRepresentationSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    CredentialRepresentation: CredentialRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GroupRepresentation: GroupRepresentationSchema,
    MappingsRepresentation: MappingsRepresentationSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserRepresentation: UserRepresentationSchema,
    UserSessionRepresentation: UserSessionRepresentationSchema,
  })
  .get('/:realm/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersParams,
    query: UsersModel.getByRealmUsersQuery,
    response: { '2XX': UsersModel.getByRealmUsersResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Get users   Returns a list of users, filtered according to query parameters',
      operationId: 'getByRealmUsers',
    },
  })
  .post('/:realm/users', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersParams,
    body: 'UserRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Create a new user   Username must be unique.',
      operationId: 'postByRealmUsers',
    },
  })
  .get('/:realm/users/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersCountParams,
    query: UsersModel.getByRealmUsersCountQuery,
    response: { '2XX': UsersModel.getByRealmUsersCountResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Returns the number of users that match the given criteria.',
      operationId: 'getByRealmUsersCount',
    },
  })
  .get('/:realm/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdParams,
    response: { '2XX': 'UserRepresentation' },
    detail: {
      tags: ['Users'],
      summary: 'Get representation of the user',
      operationId: 'getByRealmUsersById',
    },
  })
  .put('/:realm/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdParams,
    body: 'UserRepresentation',
    response: { '2XX': t.Void() },
    detail: { tags: ['Users'], summary: 'Update the user', operationId: 'putByRealmUsersById' },
  })
  .delete('/:realm/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Users'], summary: 'Delete the user', operationId: 'deleteByRealmUsersById' },
  })
  .get('/:realm/users/:id/configured-user-storage-credential-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdConfiguredUserStorageCredentialTypesParams,
    response: {
      '2XX': UsersModel.getByRealmUsersByIdConfiguredUserStorageCredentialTypesResponse2XX,
    },
    detail: {
      tags: ['Users'],
      summary:
        'Return credential types, which are provided by the user storage where user is stored.',
      operationId: 'getByRealmUsersByIdConfiguredUserStorageCredentialTypes',
    },
  })
  .get('/:realm/users/:id/consents', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdConsentsParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdConsentsResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Get consents granted by the user',
      operationId: 'getByRealmUsersByIdConsents',
    },
  })
  .delete('/:realm/users/:id/consents/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdConsentsByClientParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Revoke consent and offline tokens for particular client from user',
      operationId: 'deleteByRealmUsersByIdConsentsByClient',
    },
  })
  .get('/:realm/users/:id/credentials', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdCredentialsParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdCredentialsResponse2XX },
    detail: { tags: ['Users'], operationId: 'getByRealmUsersByIdCredentials' },
  })
  .delete('/:realm/users/:id/credentials/:credentialId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdCredentialsByCredentialIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Remove a credential for a user',
      operationId: 'deleteByRealmUsersByIdCredentialsByCredentialId',
    },
  })
  .post(
    '/:realm/users/:id/credentials/:credentialId/moveAfter/:newPreviousCredentialId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        UsersModel.postByRealmUsersByIdCredentialsByCredentialIdMoveAfterByNewPreviousCredentialIdParams,
      response: { '2XX': t.Void() },
      detail: {
        tags: ['Users'],
        summary: 'Move a credential to a position behind another credential',
        operationId:
          'postByRealmUsersByIdCredentialsByCredentialIdMoveAfterByNewPreviousCredentialId',
      },
    },
  )
  .post('/:realm/users/:id/credentials/:credentialId/moveToFirst', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersByIdCredentialsByCredentialIdMoveToFirstParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Move a credential to a first position in the credentials list of the user',
      operationId: 'postByRealmUsersByIdCredentialsByCredentialIdMoveToFirst',
    },
  })
  .put('/:realm/users/:id/credentials/:credentialId/userLabel', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdCredentialsByCredentialIdUserLabelParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update a credential label for a user',
      operationId: 'putByRealmUsersByIdCredentialsByCredentialIdUserLabel',
    },
  })
  .put('/:realm/users/:id/disable-credential-types', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdDisableCredentialTypesParams,
    body: UsersModel.putByRealmUsersByIdDisableCredentialTypesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Disable all credentials for a user of a specific type',
      operationId: 'putByRealmUsersByIdDisableCredentialTypes',
    },
  })
  .put('/:realm/users/:id/execute-actions-email', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdExecuteActionsEmailParams,
    query: UsersModel.putByRealmUsersByIdExecuteActionsEmailQuery,
    body: UsersModel.putByRealmUsersByIdExecuteActionsEmailBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Send a update account email to the user   An email contains a link the user can click to perform a set of required actions.',
      operationId: 'putByRealmUsersByIdExecuteActionsEmail',
    },
  })
  .get('/:realm/users/:id/federated-identity', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdFederatedIdentityParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdFederatedIdentityResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Get social logins associated with the user',
      operationId: 'getByRealmUsersByIdFederatedIdentity',
    },
  })
  .post('/:realm/users/:id/federated-identity/:provider', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersByIdFederatedIdentityByProviderParams,
    body: 'FederatedIdentityRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Add a social login provider to the user',
      operationId: 'postByRealmUsersByIdFederatedIdentityByProvider',
    },
  })
  .delete('/:realm/users/:id/federated-identity/:provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdFederatedIdentityByProviderParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Remove a social login provider from user',
      operationId: 'deleteByRealmUsersByIdFederatedIdentityByProvider',
    },
  })
  .get('/:realm/users/:id/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdGroupsParams,
    query: UsersModel.getByRealmUsersByIdGroupsQuery,
    response: { '2XX': UsersModel.getByRealmUsersByIdGroupsResponse2XX },
    detail: { tags: ['Users'], operationId: 'getByRealmUsersByIdGroups' },
  })
  .get('/:realm/users/:id/groups/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdGroupsCountParams,
    query: UsersModel.getByRealmUsersByIdGroupsCountQuery,
    response: { '2XX': UsersModel.getByRealmUsersByIdGroupsCountResponse2XX },
    detail: { tags: ['Users'], operationId: 'getByRealmUsersByIdGroupsCount' },
  })
  .put('/:realm/users/:id/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdGroupsByGroupIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Users'], operationId: 'putByRealmUsersByIdGroupsByGroupId' },
  })
  .delete('/:realm/users/:id/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdGroupsByGroupIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Users'], operationId: 'deleteByRealmUsersByIdGroupsByGroupId' },
  })
  .post('/:realm/users/:id/impersonation', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersByIdImpersonationParams,
    response: { '2XX': UsersModel.postByRealmUsersByIdImpersonationResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Impersonate the user',
      operationId: 'postByRealmUsersByIdImpersonation',
    },
  })
  .post('/:realm/users/:id/logout', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersByIdLogoutParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Remove all user sessions associated with the user   Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user.',
      operationId: 'postByRealmUsersByIdLogout',
    },
  })
  .get('/:realm/users/:id/offline-sessions/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdOfflineSessionsByClientIdParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdOfflineSessionsByClientIdResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Get offline sessions associated with the user and client',
      operationId: 'getByRealmUsersByIdOfflineSessionsByClientId',
    },
  })
  .put('/:realm/users/:id/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdResetPasswordParams,
    body: 'CredentialRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Set up a new password for the user.',
      operationId: 'putByRealmUsersByIdResetPassword',
    },
  })
  .get('/:realm/users/:id/role-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsParams,
    response: { '2XX': 'MappingsRepresentation' },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      operationId: 'getByRealmUsersByIdRoleMappings',
    },
  })
  .get('/:realm/users/:id/role-mappings/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsClientsByClientParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdRoleMappingsClientsByClientResponse2XX },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user, and the app',
      operationId: 'getByRealmUsersByIdRoleMappingsClientsByClient',
    },
  })
  .post('/:realm/users/:id/role-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersByIdRoleMappingsClientsByClientParams,
    body: UsersModel.postByRealmUsersByIdRoleMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user role mapping',
      operationId: 'postByRealmUsersByIdRoleMappingsClientsByClient',
    },
  })
  .delete('/:realm/users/:id/role-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdRoleMappingsClientsByClientParams,
    body: UsersModel.deleteByRealmUsersByIdRoleMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user role mapping',
      operationId: 'deleteByRealmUsersByIdRoleMappingsClientsByClient',
    },
  })
  .get('/:realm/users/:id/role-mappings/clients/:client/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsClientsByClientAvailableParams,
    response: {
      '2XX': UsersModel.getByRealmUsersByIdRoleMappingsClientsByClientAvailableResponse2XX,
    },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user',
      operationId: 'getByRealmUsersByIdRoleMappingsClientsByClientAvailable',
    },
  })
  .get('/:realm/users/:id/role-mappings/clients/:client/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsClientsByClientCompositeParams,
    response: {
      '2XX': UsersModel.getByRealmUsersByIdRoleMappingsClientsByClientCompositeResponse2XX,
    },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings   This recurses any composite roles',
      operationId: 'getByRealmUsersByIdRoleMappingsClientsByClientComposite',
    },
  })
  .get('/:realm/users/:id/role-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsRealmParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdRoleMappingsRealmResponse2XX },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      operationId: 'getByRealmUsersByIdRoleMappingsRealm',
    },
  })
  .post('/:realm/users/:id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postByRealmUsersByIdRoleMappingsRealmParams,
    body: UsersModel.postByRealmUsersByIdRoleMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      operationId: 'postByRealmUsersByIdRoleMappingsRealm',
    },
  })
  .delete('/:realm/users/:id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deleteByRealmUsersByIdRoleMappingsRealmParams,
    body: UsersModel.deleteByRealmUsersByIdRoleMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      operationId: 'deleteByRealmUsersByIdRoleMappingsRealm',
    },
  })
  .get('/:realm/users/:id/role-mappings/realm/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsRealmAvailableParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdRoleMappingsRealmAvailableResponse2XX },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      operationId: 'getByRealmUsersByIdRoleMappingsRealmAvailable',
    },
  })
  .get('/:realm/users/:id/role-mappings/realm/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdRoleMappingsRealmCompositeParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdRoleMappingsRealmCompositeResponse2XX },
    detail: {
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
      operationId: 'getByRealmUsersByIdRoleMappingsRealmComposite',
    },
  })
  .put('/:realm/users/:id/send-verify-email', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.putByRealmUsersByIdSendVerifyEmailParams,
    query: UsersModel.putByRealmUsersByIdSendVerifyEmailQuery,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Users'],
      summary:
        'Send an email-verification email to the user   An email contains a link the user can click to verify their email address.',
      operationId: 'putByRealmUsersByIdSendVerifyEmail',
    },
  })
  .get('/:realm/users/:id/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getByRealmUsersByIdSessionsParams,
    response: { '2XX': UsersModel.getByRealmUsersByIdSessionsResponse2XX },
    detail: {
      tags: ['Users'],
      summary: 'Get sessions associated with the user',
      operationId: 'getByRealmUsersByIdSessions',
    },
  })
