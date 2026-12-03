import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  GroupBaseSchema,
  GroupMiniSchema,
  GroupMembershipSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { GroupMembershipsModel } from './model'

export const groupMemberships = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    GroupBase: GroupBaseSchema,
    GroupMini: GroupMiniSchema,
    GroupMembership: GroupMembershipSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .post('/group_memberships', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GroupMembershipsModel.post_group_membershipsQuery,
    body: GroupMembershipsModel.post_group_membershipsBody,
    response: { 201: 'GroupMembership', 403: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['Group memberships'],
      summary: 'Add user to group',
      description:
        'Creates a group membership. Only users with\nadmin-level permissions will be able to use this API.',
      operationId: 'post_group_memberships',
    },
  })
  .get('/group_memberships/:group_membership_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupMembershipsModel.get_group_memberships_idParams,
    query: GroupMembershipsModel.get_group_memberships_idQuery,
    response: { 200: 'GroupMembership', default: 'ClientError' },
    detail: {
      tags: ['Group memberships'],
      summary: 'Get group membership',
      description:
        'Retrieves a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'get_group_memberships_id',
    },
  })
  .put('/group_memberships/:group_membership_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GroupMembershipsModel.put_group_memberships_idParams,
    query: GroupMembershipsModel.put_group_memberships_idQuery,
    body: GroupMembershipsModel.put_group_memberships_idBody,
    response: { 200: 'GroupMembership', default: 'ClientError' },
    detail: {
      tags: ['Group memberships'],
      summary: 'Update group membership',
      description:
        "Updates a user's group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.",
      operationId: 'put_group_memberships_id',
    },
  })
  .delete('/group_memberships/:group_membership_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupMembershipsModel.delete_group_memberships_idParams,
    response: { 204: t.Void(), default: 'ClientError' },
    detail: {
      tags: ['Group memberships'],
      summary: 'Remove user from group',
      description:
        'Deletes a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
      operationId: 'delete_group_memberships_id',
    },
  })
