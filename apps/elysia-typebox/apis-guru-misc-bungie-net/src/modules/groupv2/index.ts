import { Elysia, t } from 'elysia'
import { Groupv2Model } from './model'

export const groupv2 = new Elysia()
  .get('/GroupV2/GetAvailableAvatars', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Returns a list of all available group avatars for the signed-in user.',
      operationId: 'GroupV2.GetAvailableAvatars',
    },
  })
  .get('/GroupV2/GetAvailableThemes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Returns a list of all available group themes.',
      operationId: 'GroupV2.GetAvailableThemes',
    },
  })
  .get('/GroupV2/GetUserClanInviteSetting/:mType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetUserClanInviteSettingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        "Gets the state of the user's clan invite preferences for a particular membership type - true if they wish to be invited to clans, false otherwise.",
      operationId: 'GroupV2.GetUserClanInviteSetting',
      security: [{ oauth2: ['ReadUserData'] }],
    },
  })
  .get('/GroupV2/Name/:groupName/:groupType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupByNameParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Get information about a specific group with the given name and type.',
      operationId: 'GroupV2.GetGroupByName',
    },
  })
  .post('/GroupV2/NameV2', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get information about a specific group with the given name and type. The POST version.',
      operationId: 'GroupV2.GetGroupByNameV2',
    },
  })
  .post('/GroupV2/Recommended/:groupType/:createDateRange', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetRecommendedGroupsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Gets groups recommended for you based on the groups to whom those you follow belong.',
      operationId: 'GroupV2.GetRecommendedGroups',
      security: [{ oauth2: ['ReadGroups'] }],
    },
  })
  .get('/GroupV2/Recover/:membershipType/:membershipId/:groupType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2RecoverGroupForFounderParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Allows a founder to manually recover a group they can see in game but not on bungie.net',
      operationId: 'GroupV2.RecoverGroupForFounder',
    },
  })
  .post('/GroupV2/Search', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Search for Groups.',
      operationId: 'GroupV2.GroupSearch',
    },
  })
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2GetPotentialGroupsForMemberParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['GroupV2'],
        description:
          'Get information about the groups that a given member has applied to or been invited to.',
        operationId: 'GroupV2.GetPotentialGroupsForMember',
      },
    },
  )
  .get('/GroupV2/User/:membershipType/:membershipId/:filter/:groupType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupsForMemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Get information about the groups that a given member has joined.',
      operationId: 'GroupV2.GetGroupsForMember',
    },
  })
  .get('/GroupV2/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Get information about a specific group of the given ID.',
      operationId: 'GroupV2.GetGroup',
    },
  })
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2AbdicateFoundershipParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['GroupV2'],
        description:
          'An administrative method to allow the founder of a group or clan to give up their position to another admin permanently.',
        operationId: 'GroupV2.AbdicateFoundership',
      },
    },
  )
  .get('/GroupV2/:groupId/AdminsAndFounder', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetAdminsAndFounderOfGroupParams,
    query: Groupv2Model.GroupV2GetAdminsAndFounderOfGroupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group who are of admin level or higher.',
      operationId: 'GroupV2.GetAdminsAndFounderOfGroup',
    },
  })
  .get('/GroupV2/:groupId/Banned', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetBannedMembersOfGroupParams,
    query: Groupv2Model.GroupV2GetBannedMembersOfGroupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get the list of banned members in a given group. Only accessible to group Admins and above. Not applicable to all groups. Check group features.',
      operationId: 'GroupV2.GetBannedMembersOfGroup',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Edit', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Edit an existing group. You must have suitable permissions in the group to perform this operation. This latest revision will only edit the fields you pass in - pass null for properties you want to leave unaltered.',
      operationId: 'GroupV2.EditGroup',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/EditClanBanner', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditClanBannerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        "Edit an existing group's clan banner. You must have suitable permissions in the group to perform this operation. All fields are required.",
      operationId: 'GroupV2.EditClanBanner',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/EditFounderOptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditFounderOptionsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Edit group options only available to a founder. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.EditFounderOptions',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/Members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetMembersOfGroupParams,
    query: Groupv2Model.GroupV2GetMembersOfGroupQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group.',
      operationId: 'GroupV2.GetMembersOfGroup',
    },
  })
  .post('/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2ApprovePendingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Approve the given membershipId to join the group/clan as long as they have applied.',
      operationId: 'GroupV2.ApprovePending',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/ApproveAll', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2ApproveAllPendingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApproveAllPending',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/ApproveList', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2ApprovePendingForListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApprovePendingForList',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/DenyAll', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2DenyAllPendingParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group.',
      operationId: 'GroupV2.DenyAllPending',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/DenyList', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2DenyPendingForListParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group that match the passed-in .',
      operationId: 'GroupV2.DenyPendingForList',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2IndividualGroupInviteParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['GroupV2'],
        description: 'Invite a user to join this group.',
        operationId: 'GroupV2.IndividualGroupInvite',
        security: [{ oauth2: ['AdminGroups'] }],
      },
    },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInviteCancel/:membershipType/:membershipId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2IndividualGroupInviteCancelParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['GroupV2'],
        description: 'Cancels a pending invitation to join a group.',
        operationId: 'GroupV2.IndividualGroupInviteCancel',
        security: [{ oauth2: ['AdminGroups'] }],
      },
    },
  )
  .get('/GroupV2/:groupId/Members/InvitedIndividuals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetInvitedIndividualsParams,
    query: Groupv2Model.GroupV2GetInvitedIndividualsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Get the list of users who have been invited into the group.',
      operationId: 'GroupV2.GetInvitedIndividuals',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/Members/Pending', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetPendingMembershipsParams,
    query: Groupv2Model.GroupV2GetPendingMembershipsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get the list of users who are awaiting a decision on their application to join a given group. Modified to include application info.',
      operationId: 'GroupV2.GetPendingMemberships',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2BanMemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Bans the requested member from the requested group for the specified period of time.',
      operationId: 'GroupV2.BanMember',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2KickMemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Kick a member from the given group, forcing them to reapply if they wish to re-join the group. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.KickMember',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2EditGroupMembershipParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['GroupV2'],
        description:
          'Edit the membership type of a given member. You must have suitable permissions in the group to perform this operation.',
        operationId: 'GroupV2.EditGroupMembership',
        security: [{ oauth2: ['AdminGroups'] }],
      },
    },
  )
  .post('/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2UnbanMemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Unbans the requested member, allowing them to re-apply for membership.',
      operationId: 'GroupV2.UnbanMember',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/OptionalConversations', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupOptionalConversationsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description: 'Gets a list of available optional conversation channels and their settings.',
      operationId: 'GroupV2.GetGroupOptionalConversations',
    },
  })
  .post('/GroupV2/:groupId/OptionalConversations/Add', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2AddOptionalConversationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Add a new optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.AddOptionalConversation',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/OptionalConversations/Edit/:conversationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditOptionalConversationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['GroupV2'],
      description:
        'Edit the settings of an optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.EditOptionalConversation',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
