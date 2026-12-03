import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  CollaborationSchema,
  CollaborationsSchema,
  FileSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  FolderSchema,
  FolderBaseSchema,
  FolderMiniSchema,
  GroupSchema,
  GroupBaseSchema,
  GroupMiniSchema,
  GroupMembershipSchema,
  GroupMembershipsSchema,
  GroupsSchema,
  ItemsSchema,
  SessionTerminationMessageSchema,
  TermsOfServiceBaseSchema,
  UserBaseSchema,
  UserMiniSchema,
  WebLinkSchema,
  WebLinkBaseSchema,
  WebLinkMiniSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    Collaboration: CollaborationSchema,
    Collaborations: CollaborationsSchema,
    File: FileSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Folder: FolderSchema,
    FolderBase: FolderBaseSchema,
    FolderMini: FolderMiniSchema,
    Group: GroupSchema,
    GroupBase: GroupBaseSchema,
    GroupMini: GroupMiniSchema,
    GroupMembership: GroupMembershipSchema,
    GroupMemberships: GroupMembershipsSchema,
    Groups: GroupsSchema,
    Items: ItemsSchema,
    SessionTerminationMessage: SessionTerminationMessageSchema,
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
    WebLink: WebLinkSchema,
    WebLinkBase: WebLinkBaseSchema,
    WebLinkMini: WebLinkMiniSchema,
  })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.get_groupsQuery,
    response: { 200: 'Groups', default: 'ClientError' },
    detail: {
      tags: ['Groups'],
      summary: 'List groups for enterprise',
      description:
        "Retrieves all of the groups for a given enterprise. The user\nmust have admin permissions to inspect enterprise's groups.",
      operationId: 'get_groups',
    },
  })
  .post('/groups', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.post_groupsQuery,
    body: GroupsModel.post_groupsBody,
    response: { 201: 'Group', 409: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Groups'],
      summary: 'Create group',
      description:
        'Creates a new group of users in an enterprise. Only users with admin\npermissions can create new groups.',
      operationId: 'post_groups',
    },
  })
  .post('/groups/terminate_sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: GroupsModel.post_groups_terminate_sessionsBody,
    response: {
      202: 'SessionTerminationMessage',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      500: 'ClientError',
      503: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create jobs to terminate user group session',
      description:
        "Validates the roles and permissions of the group,\nand creates asynchronous jobs\nto terminate the group's sessions.\nReturns the status for the POST request.",
      operationId: 'post_groups_terminate_sessions',
    },
  })
  .get('/groups/:group_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_groups_idParams,
    query: GroupsModel.get_groups_idQuery,
    response: { 200: 'Group', default: 'ClientError' },
    detail: {
      tags: ['Groups'],
      summary: 'Get group',
      description:
        'Retrieves information about a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_groups_id',
    },
  })
  .put('/groups/:group_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.put_groups_idParams,
    query: GroupsModel.put_groups_idQuery,
    body: GroupsModel.put_groups_idBody,
    response: { 200: 'Group', 409: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Groups'],
      summary: 'Update group',
      description:
        'Updates a specific group. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'put_groups_id',
    },
  })
  .delete('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.delete_groups_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Groups'],
      summary: 'Remove group',
      description:
        'Permanently deletes a group. Only users with\nadmin-level permissions will be able to use this API.',
      operationId: 'delete_groups_id',
    },
  })
  .get('/groups/:group_id/collaborations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_groups_id_collaborationsParams,
    query: GroupsModel.get_groups_id_collaborationsQuery,
    response: { 200: 'Collaborations', default: 'ClientError' },
    detail: {
      tags: ['Collaborations (List)'],
      summary: 'List group collaborations',
      description:
        "Retrieves all the collaborations for a group. The user\nmust have admin permissions to inspect enterprise's groups.\n\nEach collaboration object has details on which files or\nfolders the group has access to and with what role.",
      operationId: 'get_groups_id_collaborations',
    },
  })
  .get('/groups/:group_id/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_groups_id_membershipsParams,
    query: GroupsModel.get_groups_id_membershipsQuery,
    response: { 200: 'GroupMemberships', default: 'ClientError' },
    detail: {
      tags: ['Group memberships'],
      summary: 'List members of group',
      description:
        'Retrieves all the members for a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_groups_id_memberships',
    },
  })
