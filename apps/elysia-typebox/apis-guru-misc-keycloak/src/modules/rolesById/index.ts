import { Elysia, t } from 'elysia'
import {
  ManagementPermissionReferenceSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
} from '../../components/schemas'
import { RolesByIdModel } from './model'

export const rolesById = new Elysia()
  .model({
    ManagementPermissionReference: ManagementPermissionReferenceSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
  })
  .get('/:realm/roles-by-id/:role-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.getByRealmRolesByIdByRoleIdParams,
    response: { '2XX': 'RoleRepresentation' },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Get a specific role’s representation',
      operationId: 'getByRealmRolesByIdByRoleId',
    },
  })
  .put('/:realm/roles-by-id/:role-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.putByRealmRolesByIdByRoleIdParams,
    body: 'RoleRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Update the role',
      operationId: 'putByRealmRolesByIdByRoleId',
    },
  })
  .delete('/:realm/roles-by-id/:role-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.deleteByRealmRolesByIdByRoleIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Delete the role',
      operationId: 'deleteByRealmRolesByIdByRoleId',
    },
  })
  .get('/:realm/roles-by-id/:role-id/composites', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.getByRealmRolesByIdByRoleIdCompositesParams,
    response: { '2XX': RolesByIdModel.getByRealmRolesByIdByRoleIdCompositesResponse2XX },
    detail: {
      tags: ['Roles (by ID)'],
      summary:
        'Get role’s children   Returns a set of role’s children provided the role is a composite.',
      operationId: 'getByRealmRolesByIdByRoleIdComposites',
    },
  })
  .post('/:realm/roles-by-id/:role-id/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.postByRealmRolesByIdByRoleIdCompositesParams,
    body: RolesByIdModel.postByRealmRolesByIdByRoleIdCompositesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Make the role a composite role by associating some child roles',
      operationId: 'postByRealmRolesByIdByRoleIdComposites',
    },
  })
  .delete('/:realm/roles-by-id/:role-id/composites', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.deleteByRealmRolesByIdByRoleIdCompositesParams,
    body: RolesByIdModel.deleteByRealmRolesByIdByRoleIdCompositesBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Remove a set of roles from the role’s composite',
      operationId: 'deleteByRealmRolesByIdByRoleIdComposites',
    },
  })
  .get('/:realm/roles-by-id/:role-id/composites/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.getByRealmRolesByIdByRoleIdCompositesClientsByClientParams,
    response: {
      '2XX': RolesByIdModel.getByRealmRolesByIdByRoleIdCompositesClientsByClientResponse2XX,
    },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Get client-level roles for the client that are in the role’s composite',
      operationId: 'getByRealmRolesByIdByRoleIdCompositesClientsByClient',
    },
  })
  .get('/:realm/roles-by-id/:role-id/composites/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.getByRealmRolesByIdByRoleIdCompositesRealmParams,
    response: { '2XX': RolesByIdModel.getByRealmRolesByIdByRoleIdCompositesRealmResponse2XX },
    detail: {
      tags: ['Roles (by ID)'],
      summary: 'Get realm-level roles that are in the role’s composite',
      operationId: 'getByRealmRolesByIdByRoleIdCompositesRealm',
    },
  })
  .get('/:realm/roles-by-id/:role-id/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.getByRealmRolesByIdByRoleIdManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      operationId: 'getByRealmRolesByIdByRoleIdManagementPermissions',
    },
  })
  .put('/:realm/roles-by-id/:role-id/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RolesByIdModel.putByRealmRolesByIdByRoleIdManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Roles (by ID)'],
      summary:
        'Return object stating whether role Authoirzation permissions have been initialized or not and a reference',
      operationId: 'putByRealmRolesByIdByRoleIdManagementPermissions',
    },
  })
