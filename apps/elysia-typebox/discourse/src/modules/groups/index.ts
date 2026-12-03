import { Elysia } from 'elysia'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .get('/groups/:name/members.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.listGroupMembersParams,
    response: { 200: GroupsModel.listGroupMembersResponse200 },
    detail: { tags: ['Groups'], summary: 'List group members', operationId: 'listGroupMembers' },
  })
  .put('/groups/:name/members.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.addGroupMembersParams,
    body: GroupsModel.addGroupMembersBody,
    response: { 200: GroupsModel.addGroupMembersResponse200 },
    detail: { tags: ['Groups'], summary: 'Add group members', operationId: 'addGroupMembers' },
  })
  .delete('/groups/:name/members.json', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.removeGroupMembersParams,
    body: GroupsModel.removeGroupMembersBody,
    response: { 200: GroupsModel.removeGroupMembersResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Remove group members',
      operationId: 'removeGroupMembers',
    },
  })
