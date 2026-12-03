import { Elysia, t } from 'elysia'
import {
  CreateGroupRequestBodySchema,
  ErrorSchema,
  GroupSchema,
  GroupAdminRequestBodySchema,
  GroupInfoSchema,
  GroupInviteSchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  MetaSchema,
  RemoveGroupParticipantRequestBodySchema,
  ResponseSchema,
  UpdateGroupInfoRequestBodySchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    CreateGroupRequestBody: CreateGroupRequestBodySchema,
    Error: ErrorSchema,
    Group: GroupSchema,
    GroupAdminRequestBody: GroupAdminRequestBodySchema,
    GroupInfo: GroupInfoSchema,
    GroupInvite: GroupInviteSchema,
    GroupInviteResponse: GroupInviteResponseSchema,
    GroupResponse: GroupResponseSchema,
    GroupsResponse: GroupsResponseSchema,
    Meta: MetaSchema,
    RemoveGroupParticipantRequestBody: RemoveGroupParticipantRequestBodySchema,
    Response: ResponseSchema,
    UpdateGroupInfoRequestBody: UpdateGroupInfoRequestBodySchema,
  })
  .get('/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GroupsResponse' },
    detail: { tags: ['Groups'], summary: 'Get-All-Groups', operationId: 'GetAllGroups' },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGroupRequestBody',
    response: { 200: 'GroupsResponse' },
    detail: { tags: ['Groups'], summary: 'Create-Group', operationId: 'CreateGroup' },
  })
  .get('/groups/:GroupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupInfoParams,
    response: { 200: 'GroupResponse' },
    detail: { tags: ['Groups'], summary: 'Get-Group-Info', operationId: 'GetGroupInfo' },
  })
  .put('/groups/:GroupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.UpdateGroupInfoParams,
    body: 'UpdateGroupInfoRequestBody',
    response: { 200: t.Void() },
    detail: { tags: ['Groups'], summary: 'Update-Group-Info', operationId: 'UpdateGroupInfo' },
  })
  .delete('/groups/:GroupId/admins', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.DemoteGroupAdminParams,
    body: 'GroupAdminRequestBody',
    response: { 200: t.Void() },
    detail: { tags: ['Groups'], summary: 'Demote-Group-Admin', operationId: 'DemoteGroupAdmin' },
  })
  .patch('/groups/:GroupId/admins', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.PromoteToGroupAdminParams,
    body: 'GroupAdminRequestBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Promote-To-Group-Admin',
      operationId: 'PromoteToGroupAdmin',
    },
  })
  .get('/groups/:GroupId/icon', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupIconBinaryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Get-Group-Icon-Binary',
      operationId: 'GetGroupIconBinary',
    },
  })
  .post('/groups/:GroupId/icon', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.SetGroupIconParams,
    body: GroupsModel.SetGroupIconBody,
    response: { 200: t.Void() },
    detail: { tags: ['Groups'], summary: 'Set-Group-Icon', operationId: 'SetGroupIcon' },
  })
  .delete('/groups/:GroupId/icon', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.DeleteGroupIconParams,
    body: GroupsModel.DeleteGroupIconBody,
    response: { 200: t.Void() },
    detail: { tags: ['Groups'], summary: 'Delete-Group-Icon', operationId: 'DeleteGroupIcon' },
  })
  .get('/groups/:GroupId/invite', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.GetGroupInviteParams,
    response: { 200: 'GroupInviteResponse' },
    detail: { tags: ['Groups'], summary: 'Get-Group-Invite', operationId: 'GetGroupInvite' },
  })
  .delete('/groups/:GroupId/invite', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.DeleteGroupInviteParams,
    response: { 200: t.Void() },
    detail: { tags: ['Groups'], summary: 'Delete-Group-Invite', operationId: 'DeleteGroupInvite' },
  })
  .post('/groups/:GroupId/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.LeaveGroupParams,
    response: { 200: t.Void() },
    detail: { tags: ['Groups'], summary: 'Leave-Group', operationId: 'LeaveGroup' },
  })
  .delete('/groups/:GroupId/participants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.RemoveGroupParticipantParams,
    body: 'RemoveGroupParticipantRequestBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Remove-Group-Participant',
      operationId: 'RemoveGroupParticipant',
    },
  })
