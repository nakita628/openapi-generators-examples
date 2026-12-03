import { Elysia, t } from 'elysia'
import {
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  ManagementPermissionReferenceSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
  UserConsentRepresentationSchema,
  UserRepresentationSchema,
} from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    CredentialRepresentation: CredentialRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GroupRepresentation: GroupRepresentationSchema,
    ManagementPermissionReference: ManagementPermissionReferenceSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserRepresentation: UserRepresentationSchema,
  })
  .get('/:realm/roles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesParams,
    query: RolesModel.getByRealmRolesQuery,
    response: { '2XX': RolesModel.getByRealmRolesResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Get all roles for the realm or client',
      operationId: 'getByRealmRoles',
    },
  })
  .post('/:realm/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.postByRealmRolesParams,
    body: 'RoleRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Create a new role for the realm or client',
      operationId: 'postByRealmRoles',
    },
  })
  .get('/:realm/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameParams,
    response: { '2XX': 'RoleRepresentation' },
    detail: {
      tags: ['Roles'],
      summary: 'Get a role by name',
      operationId: 'getByRealmRolesByRoleName',
    },
  })
  .put('/:realm/roles/:role-name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.putByRealmRolesByRoleNameParams,
    body: 'RoleRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Update a role by name',
      operationId: 'putByRealmRolesByRoleName',
    },
  })
  .delete('/:realm/roles/:role-name', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.deleteByRealmRolesByRoleNameParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Delete a role by name',
      operationId: 'deleteByRealmRolesByRoleName',
    },
  })
  .get('/:realm/roles/:role-name/composites', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameCompositesParams,
    response: { '2XX': RolesModel.getByRealmRolesByRoleNameCompositesResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Get composites of the role',
      operationId: 'getByRealmRolesByRoleNameComposites',
    },
  })
  .post('/:realm/roles/:role-name/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.postByRealmRolesByRoleNameCompositesParams,
    body: RolesModel.postByRealmRolesByRoleNameCompositesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Add a composite to the role',
      operationId: 'postByRealmRolesByRoleNameComposites',
    },
  })
  .delete('/:realm/roles/:role-name/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.deleteByRealmRolesByRoleNameCompositesParams,
    body: RolesModel.deleteByRealmRolesByRoleNameCompositesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles'],
      summary: 'Remove roles from the role’s composite',
      operationId: 'deleteByRealmRolesByRoleNameComposites',
    },
  })
  .get('/:realm/roles/:role-name/composites/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameCompositesClientsByClientParams,
    response: { '2XX': RolesModel.getByRealmRolesByRoleNameCompositesClientsByClientResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'An app-level roles for the specified app for the role’s composite',
      operationId: 'getByRealmRolesByRoleNameCompositesClientsByClient',
    },
  })
  .get('/:realm/roles/:role-name/composites/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameCompositesRealmParams,
    response: { '2XX': RolesModel.getByRealmRolesByRoleNameCompositesRealmResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Get realm-level roles of the role’s composite',
      operationId: 'getByRealmRolesByRoleNameCompositesRealm',
    },
  })
  .get('/:realm/roles/:role-name/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameGroupsParams,
    query: RolesModel.getByRealmRolesByRoleNameGroupsQuery,
    response: { '2XX': RolesModel.getByRealmRolesByRoleNameGroupsResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Return List of Groups that have the specified role name',
      operationId: 'getByRealmRolesByRoleNameGroups',
    },
  })
  .get('/:realm/roles/:role-name/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      operationId: 'getByRealmRolesByRoleNameManagementPermissions',
    },
  })
  .put('/:realm/roles/:role-name/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesModel.putByRealmRolesByRoleNameManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Roles'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      operationId: 'putByRealmRolesByRoleNameManagementPermissions',
    },
  })
  .get('/:realm/roles/:role-name/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.getByRealmRolesByRoleNameUsersParams,
    query: RolesModel.getByRealmRolesByRoleNameUsersQuery,
    response: { '2XX': RolesModel.getByRealmRolesByRoleNameUsersResponse2XX },
    detail: {
      tags: ['Roles'],
      summary: 'Return List of Users that have the specified role name',
      operationId: 'getByRealmRolesByRoleNameUsers',
    },
  })
