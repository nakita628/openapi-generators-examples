import { Elysia, t } from 'elysia'
import {
  CredentialRepresentationSchema,
  FederatedIdentityRepresentationSchema,
  GroupRepresentationSchema,
  ManagementPermissionReferenceSchema,
  MappingsRepresentationSchema,
  RoleRepresentationSchema,
  RoleRepresentationCompositesSchema,
  UserConsentRepresentationSchema,
  UserRepresentationSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    CredentialRepresentation: CredentialRepresentationSchema,
    FederatedIdentityRepresentation: FederatedIdentityRepresentationSchema,
    GroupRepresentation: GroupRepresentationSchema,
    ManagementPermissionReference: ManagementPermissionReferenceSchema,
    MappingsRepresentation: MappingsRepresentationSchema,
    RoleRepresentation: RoleRepresentationSchema,
    RoleRepresentationComposites: RoleRepresentationCompositesSchema,
    UserConsentRepresentation: UserConsentRepresentationSchema,
    UserRepresentation: UserRepresentationSchema,
  })
  .get('/:realm/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsParams,
    query: GroupsModel.getByRealmGroupsQuery,
    response: { '2XX': GroupsModel.getByRealmGroupsResponse2XX },
    detail: { tags: ['Groups'], summary: 'Get group hierarchy.', operationId: 'getByRealmGroups' },
  })
  .post('/:realm/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postByRealmGroupsParams,
    body: 'GroupRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'create or add a top level realm groupSet or create child.',
      operationId: 'postByRealmGroups',
    },
  })
  .get('/:realm/groups/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsCountParams,
    query: GroupsModel.getByRealmGroupsCountQuery,
    response: { '2XX': GroupsModel.getByRealmGroupsCountResponse2XX },
    detail: {
      tags: ['Groups'],
      summary: 'Returns the groups counts.',
      operationId: 'getByRealmGroupsCount',
    },
  })
  .get('/:realm/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdParams,
    response: { '2XX': 'GroupRepresentation' },
    detail: { tags: ['Groups'], operationId: 'getByRealmGroupsById' },
  })
  .put('/:realm/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.putByRealmGroupsByIdParams,
    body: 'GroupRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Update group, ignores subgroups.',
      operationId: 'putByRealmGroupsById',
    },
  })
  .delete('/:realm/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteByRealmGroupsByIdParams,
    response: { '2XX': t.Void() },
    detail: { tags: ['Groups'], operationId: 'deleteByRealmGroupsById' },
  })
  .post('/:realm/groups/:id/children', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postByRealmGroupsByIdChildrenParams,
    body: 'GroupRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Set or create child.',
      operationId: 'postByRealmGroupsByIdChildren',
    },
  })
  .get('/:realm/groups/:id/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'getByRealmGroupsByIdManagementPermissions',
    },
  })
  .put('/:realm/groups/:id/management/permissions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.putByRealmGroupsByIdManagementPermissionsParams,
    body: 'ManagementPermissionReference',
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Groups'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'putByRealmGroupsByIdManagementPermissions',
    },
  })
  .get('/:realm/groups/:id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdMembersParams,
    query: GroupsModel.getByRealmGroupsByIdMembersQuery,
    response: { '2XX': GroupsModel.getByRealmGroupsByIdMembersResponse2XX },
    detail: {
      tags: ['Groups'],
      summary: 'Get users   Returns a list of users, filtered according to query parameters',
      operationId: 'getByRealmGroupsByIdMembers',
    },
  })
  .get('/:realm/groups/:id/role-mappings', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsParams,
    response: { '2XX': 'MappingsRepresentation' },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get role mappings',
      operationId: 'getByRealmGroupsByIdRoleMappings',
    },
  })
  .get('/:realm/groups/:id/role-mappings/clients/:client', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsClientsByClientParams,
    response: { '2XX': GroupsModel.getByRealmGroupsByIdRoleMappingsClientsByClientResponse2XX },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get client-level role mappings for the user, and the app',
      operationId: 'getByRealmGroupsByIdRoleMappingsClientsByClient',
    },
  })
  .post('/:realm/groups/:id/role-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postByRealmGroupsByIdRoleMappingsClientsByClientParams,
    body: GroupsModel.postByRealmGroupsByIdRoleMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Add client-level roles to the user role mapping',
      operationId: 'postByRealmGroupsByIdRoleMappingsClientsByClient',
    },
  })
  .delete('/:realm/groups/:id/role-mappings/clients/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteByRealmGroupsByIdRoleMappingsClientsByClientParams,
    body: GroupsModel.deleteByRealmGroupsByIdRoleMappingsClientsByClientBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Delete client-level roles from user role mapping',
      operationId: 'deleteByRealmGroupsByIdRoleMappingsClientsByClient',
    },
  })
  .get('/:realm/groups/:id/role-mappings/clients/:client/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsClientsByClientAvailableParams,
    response: {
      '2XX': GroupsModel.getByRealmGroupsByIdRoleMappingsClientsByClientAvailableResponse2XX,
    },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get available client-level roles that can be mapped to the user',
      operationId: 'getByRealmGroupsByIdRoleMappingsClientsByClientAvailable',
    },
  })
  .get('/:realm/groups/:id/role-mappings/clients/:client/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsClientsByClientCompositeParams,
    response: {
      '2XX': GroupsModel.getByRealmGroupsByIdRoleMappingsClientsByClientCompositeResponse2XX,
    },
    detail: {
      tags: ['Client Role Mappings'],
      summary: 'Get effective client-level role mappings   This recurses any composite roles',
      operationId: 'getByRealmGroupsByIdRoleMappingsClientsByClientComposite',
    },
  })
  .get('/:realm/groups/:id/role-mappings/realm', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsRealmParams,
    response: { '2XX': GroupsModel.getByRealmGroupsByIdRoleMappingsRealmResponse2XX },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level role mappings',
      operationId: 'getByRealmGroupsByIdRoleMappingsRealm',
    },
  })
  .post('/:realm/groups/:id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.postByRealmGroupsByIdRoleMappingsRealmParams,
    body: GroupsModel.postByRealmGroupsByIdRoleMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Add realm-level role mappings to the user',
      operationId: 'postByRealmGroupsByIdRoleMappingsRealm',
    },
  })
  .delete('/:realm/groups/:id/role-mappings/realm', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteByRealmGroupsByIdRoleMappingsRealmParams,
    body: GroupsModel.deleteByRealmGroupsByIdRoleMappingsRealmBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Delete realm-level role mappings',
      operationId: 'deleteByRealmGroupsByIdRoleMappingsRealm',
    },
  })
  .get('/:realm/groups/:id/role-mappings/realm/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsRealmAvailableParams,
    response: { '2XX': GroupsModel.getByRealmGroupsByIdRoleMappingsRealmAvailableResponse2XX },
    detail: {
      tags: ['Role Mapper'],
      summary: 'Get realm-level roles that can be mapped',
      operationId: 'getByRealmGroupsByIdRoleMappingsRealmAvailable',
    },
  })
  .get('/:realm/groups/:id/role-mappings/realm/composite', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getByRealmGroupsByIdRoleMappingsRealmCompositeParams,
    response: { '2XX': GroupsModel.getByRealmGroupsByIdRoleMappingsRealmCompositeResponse2XX },
    detail: {
      tags: ['Role Mapper'],
      summary:
        'Get effective realm-level role mappings   This will recurse all composite roles to get the result.',
      operationId: 'getByRealmGroupsByIdRoleMappingsRealmComposite',
    },
  })
