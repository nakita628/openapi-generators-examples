import { Hono } from 'hono'
import {
  getGroupV2GetAvailableAvatarsIndexHandler,
  getGroupV2GetAvailableThemesIndexHandler,
  getGroupV2GetUserClanInviteSettingMTypeIndexHandler,
  getGroupV2NameGroupNameGroupTypeIndexHandler,
  postGroupV2NameV2IndexHandler,
  postGroupV2RecommendedGroupTypeCreateDateRangeIndexHandler,
  getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexHandler,
  postGroupV2SearchIndexHandler,
  getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexHandler,
  getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexHandler,
  getGroupV2GroupIdIndexHandler,
  postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexHandler,
  getGroupV2GroupIdAdminsAndFounderIndexHandler,
  getGroupV2GroupIdBannedIndexHandler,
  postGroupV2GroupIdEditIndexHandler,
  postGroupV2GroupIdEditClanBannerIndexHandler,
  postGroupV2GroupIdEditFounderOptionsIndexHandler,
  getGroupV2GroupIdMembersIndexHandler,
  postGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexHandler,
  postGroupV2GroupIdMembersApproveAllIndexHandler,
  postGroupV2GroupIdMembersApproveListIndexHandler,
  postGroupV2GroupIdMembersDenyAllIndexHandler,
  postGroupV2GroupIdMembersDenyListIndexHandler,
  postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexHandler,
  postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexHandler,
  getGroupV2GroupIdMembersInvitedIndividualsIndexHandler,
  getGroupV2GroupIdMembersPendingIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexHandler,
  getGroupV2GroupIdOptionalConversationsIndexHandler,
  postGroupV2GroupIdOptionalConversationsAddIndexHandler,
  postGroupV2GroupIdOptionalConversationsEditConversationIdIndexHandler,
} from '../routes'

export const groupV2Handler = new Hono()
  .get(
    '/GroupV2/GetAvailableAvatars/',
    getGroupV2GetAvailableAvatarsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/GetAvailableThemes/',
    getGroupV2GetAvailableThemesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/GetUserClanInviteSetting/:mType/',
    getGroupV2GetUserClanInviteSettingMTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/Name/:groupName/:groupType/',
    getGroupV2NameGroupNameGroupTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/NameV2/',
    postGroupV2NameV2IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/Recommended/:groupType/:createDateRange/',
    postGroupV2RecommendedGroupTypeCreateDateRangeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/Recover/:membershipType/:membershipId/:groupType/',
    getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/Search/',
    postGroupV2SearchIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType/',
    getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/User/:membershipType/:membershipId/:filter/:groupType/',
    getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/',
    getGroupV2GroupIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew/',
    postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/:groupId/AdminsAndFounder/',
    getGroupV2GroupIdAdminsAndFounderIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/Banned/',
    getGroupV2GroupIdBannedIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Edit/',
    postGroupV2GroupIdEditIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/EditClanBanner/',
    postGroupV2GroupIdEditClanBannerIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/EditFounderOptions/',
    postGroupV2GroupIdEditFounderOptionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/Members/',
    getGroupV2GroupIdMembersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId/',
    postGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveAll/',
    postGroupV2GroupIdMembersApproveAllIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveList/',
    postGroupV2GroupIdMembersApproveListIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/DenyAll/',
    postGroupV2GroupIdMembersDenyAllIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/DenyList/',
    postGroupV2GroupIdMembersDenyListIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId/',
    postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInviteCancel/:membershipType/:membershipId/',
    postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/:groupId/Members/InvitedIndividuals/',
    getGroupV2GroupIdMembersInvitedIndividualsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/Members/Pending/',
    getGroupV2GroupIdMembersPendingIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/:groupId/OptionalConversations/',
    getGroupV2GroupIdOptionalConversationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Add/',
    postGroupV2GroupIdOptionalConversationsAddIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Edit/:conversationId/',
    postGroupV2GroupIdOptionalConversationsEditConversationIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
