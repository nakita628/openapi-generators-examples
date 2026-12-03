import { Elysia } from 'elysia'
import {
  ConfigGroupThemeSchema,
  DestinyDestinyProgressionSchema,
  DestinyDestinyProgressionResetEntrySchema,
  DestinyDestinyProgressionRewardItemSocketOverrideStateSchema,
  DestinyDestinyStatSchema,
  EntitiesEntityActionResultSchema,
  GroupsV2ClanBannerSchema,
  GroupsV2GetGroupsForMemberResponseSchema,
  GroupsV2GroupApplicationListRequestSchema,
  GroupsV2GroupApplicationRequestSchema,
  GroupsV2GroupApplicationResponseSchema,
  GroupsV2GroupBanSchema,
  GroupsV2GroupBanRequestSchema,
  GroupsV2GroupEditActionSchema,
  GroupsV2GroupEditHistorySchema,
  GroupsV2GroupFeaturesSchema,
  GroupsV2GroupMemberSchema,
  GroupsV2GroupMemberApplicationSchema,
  GroupsV2GroupMemberLeaveResultSchema,
  GroupsV2GroupMembershipSchema,
  GroupsV2GroupMembershipSearchResponseSchema,
  GroupsV2GroupNameSearchRequestSchema,
  GroupsV2GroupOptionalConversationSchema,
  GroupsV2GroupOptionalConversationAddRequestSchema,
  GroupsV2GroupOptionalConversationEditRequestSchema,
  GroupsV2GroupOptionsEditActionSchema,
  GroupsV2GroupPotentialMemberSchema,
  GroupsV2GroupPotentialMembershipSchema,
  GroupsV2GroupPotentialMembershipSearchResponseSchema,
  GroupsV2GroupQuerySchema,
  GroupsV2GroupResponseSchema,
  GroupsV2GroupSearchResponseSchema,
  GroupsV2GroupUserInfoCardSchema,
  GroupsV2GroupV2Schema,
  GroupsV2GroupV2CardSchema,
  GroupsV2GroupV2ClanInfoSchema,
  GroupsV2GroupV2ClanInfoAndInvestmentSchema,
  QueriesPagedQuerySchema,
  SearchResultOfGroupBanSchema,
  SearchResultOfGroupEditHistorySchema,
  SearchResultOfGroupMemberSchema,
  SearchResultOfGroupMemberApplicationSchema,
  UserUserInfoCardSchema,
  UserUserMembershipSchema,
} from '../../components/schemas'
import { Groupv2Model } from './model'

export const groupv2 = new Elysia()
  .model({
    ConfigGroupTheme: ConfigGroupThemeSchema,
    DestinyDestinyProgression: DestinyDestinyProgressionSchema,
    DestinyDestinyProgressionResetEntry: DestinyDestinyProgressionResetEntrySchema,
    DestinyDestinyProgressionRewardItemSocketOverrideState:
      DestinyDestinyProgressionRewardItemSocketOverrideStateSchema,
    DestinyDestinyStat: DestinyDestinyStatSchema,
    EntitiesEntityActionResult: EntitiesEntityActionResultSchema,
    GroupsV2ClanBanner: GroupsV2ClanBannerSchema,
    GroupsV2GetGroupsForMemberResponse: GroupsV2GetGroupsForMemberResponseSchema,
    GroupsV2GroupApplicationListRequest: GroupsV2GroupApplicationListRequestSchema,
    GroupsV2GroupApplicationRequest: GroupsV2GroupApplicationRequestSchema,
    GroupsV2GroupApplicationResponse: GroupsV2GroupApplicationResponseSchema,
    GroupsV2GroupBan: GroupsV2GroupBanSchema,
    GroupsV2GroupBanRequest: GroupsV2GroupBanRequestSchema,
    GroupsV2GroupEditAction: GroupsV2GroupEditActionSchema,
    GroupsV2GroupEditHistory: GroupsV2GroupEditHistorySchema,
    GroupsV2GroupFeatures: GroupsV2GroupFeaturesSchema,
    GroupsV2GroupMember: GroupsV2GroupMemberSchema,
    GroupsV2GroupMemberApplication: GroupsV2GroupMemberApplicationSchema,
    GroupsV2GroupMemberLeaveResult: GroupsV2GroupMemberLeaveResultSchema,
    GroupsV2GroupMembership: GroupsV2GroupMembershipSchema,
    GroupsV2GroupMembershipSearchResponse: GroupsV2GroupMembershipSearchResponseSchema,
    GroupsV2GroupNameSearchRequest: GroupsV2GroupNameSearchRequestSchema,
    GroupsV2GroupOptionalConversation: GroupsV2GroupOptionalConversationSchema,
    GroupsV2GroupOptionalConversationAddRequest: GroupsV2GroupOptionalConversationAddRequestSchema,
    GroupsV2GroupOptionalConversationEditRequest:
      GroupsV2GroupOptionalConversationEditRequestSchema,
    GroupsV2GroupOptionsEditAction: GroupsV2GroupOptionsEditActionSchema,
    GroupsV2GroupPotentialMember: GroupsV2GroupPotentialMemberSchema,
    GroupsV2GroupPotentialMembership: GroupsV2GroupPotentialMembershipSchema,
    GroupsV2GroupPotentialMembershipSearchResponse:
      GroupsV2GroupPotentialMembershipSearchResponseSchema,
    GroupsV2GroupQuery: GroupsV2GroupQuerySchema,
    GroupsV2GroupResponse: GroupsV2GroupResponseSchema,
    GroupsV2GroupSearchResponse: GroupsV2GroupSearchResponseSchema,
    GroupsV2GroupUserInfoCard: GroupsV2GroupUserInfoCardSchema,
    GroupsV2GroupV2: GroupsV2GroupV2Schema,
    GroupsV2GroupV2Card: GroupsV2GroupV2CardSchema,
    GroupsV2GroupV2ClanInfo: GroupsV2GroupV2ClanInfoSchema,
    GroupsV2GroupV2ClanInfoAndInvestment: GroupsV2GroupV2ClanInfoAndInvestmentSchema,
    QueriesPagedQuery: QueriesPagedQuerySchema,
    SearchResultOfGroupBan: SearchResultOfGroupBanSchema,
    SearchResultOfGroupEditHistory: SearchResultOfGroupEditHistorySchema,
    SearchResultOfGroupMember: SearchResultOfGroupMemberSchema,
    SearchResultOfGroupMemberApplication: SearchResultOfGroupMemberApplicationSchema,
    UserUserInfoCard: UserUserInfoCardSchema,
    UserUserMembership: UserUserMembershipSchema,
  })
  .get('/GroupV2/GetAvailableAvatars', () => { throw new Error('Not implemented') }, {
    response: { 200: Groupv2Model.GroupV2GetAvailableAvatarsResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Returns a list of all available group avatars for the signed-in user.',
      operationId: 'GroupV2.GetAvailableAvatars',
    },
  })
  .get('/GroupV2/GetAvailableThemes', () => { throw new Error('Not implemented') }, {
    response: { 200: Groupv2Model.GroupV2GetAvailableThemesResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Returns a list of all available group themes.',
      operationId: 'GroupV2.GetAvailableThemes',
    },
  })
  .get('/GroupV2/GetUserClanInviteSetting/:mType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetUserClanInviteSettingParams,
    response: { 200: Groupv2Model.GroupV2GetUserClanInviteSettingResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        "Gets the state of the user's clan invite preferences for a particular membership type - true if they wish to be invited to clans, false otherwise.",
      operationId: 'GroupV2.GetUserClanInviteSetting',
      security: [{ oauth2: ['ReadUserData'] }],
    },
  })
  .post('/GroupV2/Recommended/:groupType/:createDateRange', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetRecommendedGroupsParams,
    response: { 200: Groupv2Model.GroupV2GetRecommendedGroupsResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Gets groups recommended for you based on the groups to whom those you follow belong.',
      operationId: 'GroupV2.GetRecommendedGroups',
      security: [{ oauth2: ['ReadGroups'] }],
    },
  })
  .post('/GroupV2/Search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupsV2GroupQuery',
    response: { 200: Groupv2Model.GroupV2GroupSearchResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Search for Groups.',
      operationId: 'GroupV2.GroupSearch',
    },
  })
  .get('/GroupV2/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupParams,
    response: { 200: Groupv2Model.GroupV2GetGroupResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Get information about a specific group of the given ID.',
      operationId: 'GroupV2.GetGroup',
    },
  })
  .get('/GroupV2/Name/:groupName/:groupType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupByNameParams,
    response: { 200: Groupv2Model.GroupV2GetGroupByNameResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Get information about a specific group with the given name and type.',
      operationId: 'GroupV2.GetGroupByName',
    },
  })
  .post('/GroupV2/NameV2', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GroupsV2GroupNameSearchRequest',
    response: { 200: Groupv2Model.GroupV2GetGroupByNameV2Response200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get information about a specific group with the given name and type. The POST version.',
      operationId: 'GroupV2.GetGroupByNameV2',
    },
  })
  .get('/GroupV2/:groupId/OptionalConversations', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupOptionalConversationsParams,
    response: { 200: Groupv2Model.GroupV2GetGroupOptionalConversationsResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Gets a list of available optional conversation channels and their settings.',
      operationId: 'GroupV2.GetGroupOptionalConversations',
    },
  })
  .post('/GroupV2/:groupId/Edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditGroupParams,
    body: 'GroupsV2GroupEditAction',
    response: { 200: Groupv2Model.GroupV2EditGroupResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Edit an existing group. You must have suitable permissions in the group to perform this operation. This latest revision will only edit the fields you pass in - pass null for properties you want to leave unaltered.',
      operationId: 'GroupV2.EditGroup',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/EditClanBanner', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditClanBannerParams,
    body: 'GroupsV2ClanBanner',
    response: { 200: Groupv2Model.GroupV2EditClanBannerResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        "Edit an existing group's clan banner. You must have suitable permissions in the group to perform this operation. All fields are required.",
      operationId: 'GroupV2.EditClanBanner',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/EditFounderOptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditFounderOptionsParams,
    body: 'GroupsV2GroupOptionsEditAction',
    response: { 200: Groupv2Model.GroupV2EditFounderOptionsResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Edit group options only available to a founder. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.EditFounderOptions',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/OptionalConversations/Add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2AddOptionalConversationParams,
    body: 'GroupsV2GroupOptionalConversationAddRequest',
    response: { 200: Groupv2Model.GroupV2AddOptionalConversationResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Add a new optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.AddOptionalConversation',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/OptionalConversations/Edit/:conversationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2EditOptionalConversationParams,
    body: 'GroupsV2GroupOptionalConversationEditRequest',
    response: { 200: Groupv2Model.GroupV2EditOptionalConversationResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Edit the settings of an optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.EditOptionalConversation',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/Members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetMembersOfGroupParams,
    query: Groupv2Model.GroupV2GetMembersOfGroupQuery,
    response: { 200: Groupv2Model.GroupV2GetMembersOfGroupResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group.',
      operationId: 'GroupV2.GetMembersOfGroup',
    },
  })
  .get('/GroupV2/:groupId/AdminsAndFounder', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetAdminsAndFounderOfGroupParams,
    response: { 200: Groupv2Model.GroupV2GetAdminsAndFounderOfGroupResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group who are of admin level or higher.',
      operationId: 'GroupV2.GetAdminsAndFounderOfGroup',
    },
  })
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2EditGroupMembershipParams,
      response: { 200: Groupv2Model.GroupV2EditGroupMembershipResponse200 },
      detail: {
        tags: ['GroupV2'],
        description:
          'Edit the membership type of a given member. You must have suitable permissions in the group to perform this operation.',
        operationId: 'GroupV2.EditGroupMembership',
        security: [{ oauth2: ['AdminGroups'] }],
      },
    },
  )
  .post('/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2KickMemberParams,
    response: { 200: Groupv2Model.GroupV2KickMemberResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Kick a member from the given group, forcing them to reapply if they wish to re-join the group. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.KickMember',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2BanMemberParams,
    body: 'GroupsV2GroupBanRequest',
    response: { 200: Groupv2Model.GroupV2BanMemberResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Bans the requested member from the requested group for the specified period of time.',
      operationId: 'GroupV2.BanMember',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2UnbanMemberParams,
    response: { 200: Groupv2Model.GroupV2UnbanMemberResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Unbans the requested member, allowing them to re-apply for membership.',
      operationId: 'GroupV2.UnbanMember',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/Banned', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetBannedMembersOfGroupParams,
    response: { 200: Groupv2Model.GroupV2GetBannedMembersOfGroupResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get the list of banned members in a given group. Only accessible to group Admins and above. Not applicable to all groups. Check group features.',
      operationId: 'GroupV2.GetBannedMembersOfGroup',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/EditHistory', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupEditHistoryParams,
    response: { 200: Groupv2Model.GroupV2GetGroupEditHistoryResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get the list of edits made to a given group. Only accessible to group Admins and above.',
      operationId: 'GroupV2.GetGroupEditHistory',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2AbdicateFoundershipParams,
      response: { 200: Groupv2Model.GroupV2AbdicateFoundershipResponse200 },
      detail: {
        tags: ['GroupV2'],
        description:
          'An administrative method to allow the founder of a group or clan to give up their position to another admin permanently.',
        operationId: 'GroupV2.AbdicateFoundership',
      },
    },
  )
  .get('/GroupV2/:groupId/Members/Pending', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetPendingMembershipsParams,
    response: { 200: Groupv2Model.GroupV2GetPendingMembershipsResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Get the list of users who are awaiting a decision on their application to join a given group. Modified to include application info.',
      operationId: 'GroupV2.GetPendingMemberships',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/:groupId/Members/InvitedIndividuals', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetInvitedIndividualsParams,
    response: { 200: Groupv2Model.GroupV2GetInvitedIndividualsResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Get the list of users who have been invited into the group.',
      operationId: 'GroupV2.GetInvitedIndividuals',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/ApproveAll', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2ApproveAllPendingParams,
    body: 'GroupsV2GroupApplicationRequest',
    response: { 200: Groupv2Model.GroupV2ApproveAllPendingResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApproveAllPending',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/DenyAll', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2DenyAllPendingParams,
    body: 'GroupsV2GroupApplicationRequest',
    response: { 200: Groupv2Model.GroupV2DenyAllPendingResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group.',
      operationId: 'GroupV2.DenyAllPending',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post('/GroupV2/:groupId/Members/ApproveList', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2ApprovePendingForListParams,
    body: 'GroupsV2GroupApplicationListRequest',
    response: { 200: Groupv2Model.GroupV2ApprovePendingForListResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApprovePendingForList',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .post(
    '/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2ApprovePendingParams,
      body: 'GroupsV2GroupApplicationRequest',
      response: { 200: Groupv2Model.GroupV2ApprovePendingResponse200 },
      detail: {
        tags: ['GroupV2'],
        description:
          'Approve the given membershipId to join the group/clan as long as they have applied.',
        operationId: 'GroupV2.ApprovePending',
        security: [{ oauth2: ['AdminGroups'] }],
      },
    },
  )
  .post('/GroupV2/:groupId/Members/DenyList', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2DenyPendingForListParams,
    body: 'GroupsV2GroupApplicationListRequest',
    response: { 200: Groupv2Model.GroupV2DenyPendingForListResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group that match the passed-in .',
      operationId: 'GroupV2.DenyPendingForList',
      security: [{ oauth2: ['AdminGroups'] }],
    },
  })
  .get('/GroupV2/User/:membershipType/:membershipId/:filter/:groupType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2GetGroupsForMemberParams,
    response: { 200: Groupv2Model.GroupV2GetGroupsForMemberResponse200 },
    detail: {
      tags: ['GroupV2'],
      description: 'Get information about the groups that a given member has joined.',
      operationId: 'GroupV2.GetGroupsForMember',
    },
  })
  .get('/GroupV2/Recover/:membershipType/:membershipId/:groupType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Groupv2Model.GroupV2RecoverGroupForFounderParams,
    response: { 200: Groupv2Model.GroupV2RecoverGroupForFounderResponse200 },
    detail: {
      tags: ['GroupV2'],
      description:
        'Allows a founder to manually recover a group they can see in game but not on bungie.net',
      operationId: 'GroupV2.RecoverGroupForFounder',
    },
  })
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2GetPotentialGroupsForMemberParams,
      response: { 200: Groupv2Model.GroupV2GetPotentialGroupsForMemberResponse200 },
      detail: {
        tags: ['GroupV2'],
        description:
          'Get information about the groups that a given member has applied to or been invited to.',
        operationId: 'GroupV2.GetPotentialGroupsForMember',
      },
    },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: Groupv2Model.GroupV2IndividualGroupInviteParams,
      body: 'GroupsV2GroupApplicationRequest',
      response: { 200: Groupv2Model.GroupV2IndividualGroupInviteResponse200 },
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
      response: { 200: Groupv2Model.GroupV2IndividualGroupInviteCancelResponse200 },
      detail: {
        tags: ['GroupV2'],
        description: 'Cancels a pending invitation to join a group.',
        operationId: 'GroupV2.IndividualGroupInviteCancel',
        security: [{ oauth2: ['AdminGroups'] }],
      },
    },
  )
