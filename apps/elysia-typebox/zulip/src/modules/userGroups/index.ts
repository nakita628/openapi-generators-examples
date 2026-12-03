import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  GroupSettingValueSchema,
  GroupSettingValueUpdateSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { UserGroupsModel } from './model'

export const userGroups = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    GroupSettingValue: GroupSettingValueSchema,
    GroupSettingValueUpdate: GroupSettingValueUpdateSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/user_groups/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserGroupsModel.createUserGroupBody,
    response: {
      200: UserGroupsModel.createUserGroupResponse200,
      400: UserGroupsModel.createUserGroupResponse400,
    },
    detail: {
      tags: ['users'],
      summary: 'Create a user group',
      description:
        'Create a new [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
      operationId: 'create-user-group',
    },
  })
  .get('/user_groups/:user_group_id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.getUserGroupMembersParams,
    query: UserGroupsModel.getUserGroupMembersQuery,
    response: { 200: UserGroupsModel.getUserGroupMembersResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get user group members',
      description:
        'Get the members of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
      operationId: 'get-user-group-members',
    },
  })
  .post('/user_groups/:user_group_id/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.updateUserGroupMembersParams,
    body: UserGroupsModel.updateUserGroupMembersBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['users'],
      summary: 'Update user group members',
      description:
        'Update the members of a [user group](/help/user-groups). The\nuser IDs must correspond to non-deactivated users.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), members\ncould not be added or removed from a deactivated group.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), group memberships of\ndeactivated users were visible to the API and could be edited via this endpoint.\n',
      operationId: 'update-user-group-members',
    },
  })
  .patch('/user_groups/:user_group_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.updateUserGroupParams,
    body: UserGroupsModel.updateUserGroupBody,
    response: { 200: 'JsonSuccess', 400: UserGroupsModel.updateUserGroupResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Update a user group',
      description:
        'Update the name, description or any of the permission settings\nof a [user group](/help/user-groups).\n\nThis endpoint is also used to reactivate a user group.\n\nNote that while permissions settings of deactivated groups can\nbe edited by this API endpoint, and those permissions settings\ndo affect the ability to modify the deactivated group and its\nmembership, the deactivated group itself cannot be mentioned\nor used in the value of any permission without first being reactivated.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nStarting with Zulip 11.0 (feature level 386), this\nendpoint can be used to reactivate a user group.\n\nPrior to Zulip 10.0 (feature level 340), only the name field\nof deactivated groups could be modified.\n',
      operationId: 'update-user-group',
    },
  })
  .get('/user_groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserGroupsModel.getUserGroupsBody,
    response: { 200: UserGroupsModel.getUserGroupsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get user groups',
      description:
        'Fetches all of the user groups in the organization.\n\n!!! warn ""\n\n    **Note**: This endpoint is not available to\n    [guest users](/help/user-roles).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
      operationId: 'get-user-groups',
    },
  })
  .get('/user_groups/:user_group_id/subgroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.getUserGroupSubgroupsParams,
    query: UserGroupsModel.getUserGroupSubgroupsQuery,
    response: { 200: UserGroupsModel.getUserGroupSubgroupsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get subgroups of a user group',
      description:
        'Get the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
      operationId: 'get-user-group-subgroups',
    },
  })
  .post('/user_groups/:user_group_id/subgroups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.updateUserGroupSubgroupsParams,
    body: UserGroupsModel.updateUserGroupSubgroupsBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['users'],
      summary: 'Update subgroups of a user group',
      description:
        'Update the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), subgroups\ncould not be added or removed from a deactivated group.\n\nNew in Zulip 6.0 (feature level 127).\n',
      operationId: 'update-user-group-subgroups',
    },
  })
  .get('/user_groups/:user_group_id/members/:user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.getIsUserGroupMemberParams,
    query: UserGroupsModel.getIsUserGroupMemberQuery,
    response: { 200: UserGroupsModel.getIsUserGroupMemberResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get user group membership status',
      description:
        'Check whether a user is member of user group.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying group membership of bot users.\n\nPrior to Zulip 10.0 (feature level 303),\nthis would return true when passed a deactivated user\nwho was a member of the user group before being deactivated.\n\nNew in Zulip 6.0 (feature level 127).\n',
      operationId: 'get-is-user-group-member',
    },
  })
  .post('/user_groups/:user_group_id/deactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserGroupsModel.deactivateUserGroupParams,
    response: { 200: 'JsonSuccess', 400: UserGroupsModel.deactivateUserGroupResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Deactivate a user group',
      description:
        'Deactivate a user group. Deactivated user groups cannot be\nused for mentions, permissions, or any other purpose, but can\nbe reactivated or renamed.\n\nDeactivating user groups is preferable to deleting them from\nthe database, since the deactivation model allows audit logs\nof changes to sensitive group-valued permissions to be\nmaintained.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
      operationId: 'deactivate-user-group',
    },
  })
