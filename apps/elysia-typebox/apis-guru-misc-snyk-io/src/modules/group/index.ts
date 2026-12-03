import { Elysia, t } from 'elysia'
import { GroupModel } from './model'

export const group = new Elysia()
  .post('/group/:groupId/audit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupModel.GetGroupLevelAuditLogsParams,
    query: GroupModel.GetGroupLevelAuditLogsQuery,
    body: GroupModel.GetGroupLevelAuditLogsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Audit logs'],
      summary: 'Get group level audit logs',
      operationId: 'Get group level audit logs',
    },
  })
  .get('/group/:groupId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupModel.ListAllMembersInAGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'List all members in a group',
      operationId: 'List all members in a group',
    },
  })
  .post('/group/:groupId/org/:orgId/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupModel.AddAMemberToAnOrganizationWithinAGroupParams,
    body: GroupModel.AddAMemberToAnOrganizationWithinAGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Add a member to an organization within a group',
      operationId: 'Add a member to an organization within a group',
    },
  })
  .get('/group/:groupId/orgs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupModel.ListAllOrganizationsInAGroupParams,
    query: GroupModel.ListAllOrganizationsInAGroupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'List all organizations in a group',
      operationId: 'List all organizations in a group',
    },
  })
  .get('/group/:groupId/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupModel.ListAllRolesInAGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'List all roles in a group',
      operationId: 'List all roles in a group',
    },
  })
  .get('/group/:groupId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupModel.ViewGroupSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'View group settings',
      operationId: 'View group settings',
    },
  })
  .put('/group/:groupId/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupModel.UpdateGroupSettingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Update group settings',
      operationId: 'Update group settings',
    },
  })
  .get('/group/:groupId/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupModel.ListAllTagsInAGroupParams,
    query: GroupModel.ListAllTagsInAGroupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'List all tags in a group',
      operationId: 'List all tags in a group',
    },
  })
  .post('/group/:groupId/tags/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupModel.DeleteTagFromGroupParams,
    body: GroupModel.DeleteTagFromGroupBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Delete tag from group',
      operationId: 'Delete tag from group',
    },
  })
