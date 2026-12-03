import { Elysia, t } from 'elysia'
import {
  ADGroupSchema,
  AddOwnerParametersSchema,
  DirectoryObjectSchema,
  DirectoryObjectListResultSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  GroupAddMemberParametersSchema,
  GroupCreateParametersSchema,
  GroupGetMemberGroupsParametersSchema,
  GroupGetMemberGroupsResultSchema,
  GroupListResultSchema,
  OdataErrorSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ADGroup: ADGroupSchema,
    AddOwnerParameters: AddOwnerParametersSchema,
    DirectoryObject: DirectoryObjectSchema,
    DirectoryObjectListResult: DirectoryObjectListResultSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    GroupAddMemberParameters: GroupAddMemberParametersSchema,
    GroupCreateParameters: GroupCreateParametersSchema,
    GroupGetMemberGroupsParameters: GroupGetMemberGroupsParametersSchema,
    GroupGetMemberGroupsResult: GroupGetMemberGroupsResultSchema,
    GroupListResult: GroupListResultSchema,
    OdataError: OdataErrorSchema,
  })
  .get('/:tenantID/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_ListParams,
    query: GroupsModel.Groups_ListQuery,
    response: { 200: 'GroupListResult', default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description: 'Gets list of groups for the current tenant.',
      operationId: 'Groups_List',
    },
  })
  .post('/:tenantID/groups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_CreateParams,
    query: GroupsModel.Groups_CreateQuery,
    body: 'GroupCreateParameters',
    response: { 201: 'ADGroup', default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description: 'Create a group in the directory.',
      operationId: 'Groups_Create',
    },
  })
  .post('/:tenantID/groups/:groupObjectId/$links/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_AddMemberParams,
    query: GroupsModel.Groups_AddMemberQuery,
    body: 'GroupAddMemberParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description: 'Add a member to a group.',
      operationId: 'Groups_AddMember',
    },
  })
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/members/:memberObjectId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GroupsModel.Groups_RemoveMemberParams,
      query: GroupsModel.Groups_RemoveMemberQuery,
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['Group'],
        description: 'Remove a member from a group.',
        operationId: 'Groups_RemoveMember',
      },
    },
  )
  .get('/:tenantID/groups/:groupObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetParams,
    query: GroupsModel.Groups_GetQuery,
    response: { 200: 'ADGroup', default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description: 'Gets group information from the directory.',
      operationId: 'Groups_Get',
    },
  })
  .delete('/:tenantID/groups/:groupObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_DeleteParams,
    query: GroupsModel.Groups_DeleteQuery,
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description: 'Delete a group from the directory.',
      operationId: 'Groups_Delete',
    },
  })
  .post('/:tenantID/groups/:groupObjectId/$links/owners', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_AddOwnerParams,
    query: GroupsModel.Groups_AddOwnerQuery,
    body: 'AddOwnerParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['GroupsOwners'],
      description: 'Add an owner to a group.',
      operationId: 'Groups_AddOwner',
    },
  })
  .delete(
    '/:tenantID/groups/:groupObjectId/$links/owners/:ownerObjectId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GroupsModel.Groups_RemoveOwnerParams,
      query: GroupsModel.Groups_RemoveOwnerQuery,
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['GroupsOwners'],
        description: 'Remove a member from owners.',
        operationId: 'Groups_RemoveOwner',
      },
    },
  )
  .post('/:tenantID/groups/:groupObjectId/getMemberGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetMemberGroupsParams,
    query: GroupsModel.Groups_GetMemberGroupsQuery,
    body: 'GroupGetMemberGroupsParameters',
    response: { 200: 'GroupGetMemberGroupsResult', default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description:
        'Gets a collection of object IDs of groups of which the specified group is a member.',
      operationId: 'Groups_GetMemberGroups',
    },
  })
  .get('/:tenantID/groups/:groupObjectId/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetGroupMembersParams,
    query: GroupsModel.Groups_GetGroupMembersQuery,
    response: { 200: 'DirectoryObjectListResult', default: 'GraphError' },
    detail: {
      tags: ['Group'],
      description: 'Gets the members of a group.',
      operationId: 'Groups_GetGroupMembers',
    },
  })
  .get('/:tenantID/groups/:groupObjectId/owners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_ListOwnersParams,
    query: GroupsModel.Groups_ListOwnersQuery,
    response: { 200: 'DirectoryObjectListResult', default: 'GraphError' },
    detail: {
      tags: ['GroupOwners'],
      summary: 'Directory objects that are owners of the group.',
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      operationId: 'Groups_ListOwners',
    },
  })
