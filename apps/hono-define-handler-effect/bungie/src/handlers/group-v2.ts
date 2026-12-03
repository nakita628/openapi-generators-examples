import { Hono } from 'hono'
import {
  getGroupV2GetAvailableAvatarsIndexHandler,
  getGroupV2GetAvailableThemesIndexHandler,
  getGroupV2GetUserClanInviteSettingMTypeIndexHandler,
  postGroupV2RecommendedGroupTypeCreateDateRangeIndexHandler,
  postGroupV2SearchIndexHandler,
  getGroupV2GroupIdIndexHandler,
  getGroupV2NameGroupNameGroupTypeIndexHandler,
  postGroupV2NameV2IndexHandler,
  getGroupV2GroupIdOptionalConversationsIndexHandler,
  postGroupV2GroupIdEditIndexHandler,
  postGroupV2GroupIdEditClanBannerIndexHandler,
  postGroupV2GroupIdEditFounderOptionsIndexHandler,
  postGroupV2GroupIdOptionalConversationsAddIndexHandler,
  postGroupV2GroupIdOptionalConversationsEditConversationIdIndexHandler,
  getGroupV2GroupIdMembersIndexHandler,
  getGroupV2GroupIdAdminsAndFounderIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexHandler,
  postGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexHandler,
  getGroupV2GroupIdBannedIndexHandler,
  getGroupV2GroupIdEditHistoryIndexHandler,
  postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexHandler,
  getGroupV2GroupIdMembersPendingIndexHandler,
  getGroupV2GroupIdMembersInvitedIndividualsIndexHandler,
  postGroupV2GroupIdMembersApproveAllIndexHandler,
  postGroupV2GroupIdMembersDenyAllIndexHandler,
  postGroupV2GroupIdMembersApproveListIndexHandler,
  postGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexHandler,
  postGroupV2GroupIdMembersDenyListIndexHandler,
  getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexHandler,
  getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexHandler,
  getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexHandler,
  postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexHandler,
  postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexHandler,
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
  .post(
    '/GroupV2/Recommended/:groupType/:createDateRange/',
    postGroupV2RecommendedGroupTypeCreateDateRangeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/Search/',
    postGroupV2SearchIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/',
    getGroupV2GroupIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/Name/:groupName/:groupType/',
    getGroupV2NameGroupNameGroupTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/NameV2/',
    postGroupV2NameV2IndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/OptionalConversations/',
    getGroupV2GroupIdOptionalConversationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Edit/',
    postGroupV2GroupIdEditIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/EditClanBanner/',
    postGroupV2GroupIdEditClanBannerIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/EditFounderOptions/',
    postGroupV2GroupIdEditFounderOptionsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Add/',
    postGroupV2GroupIdOptionalConversationsAddIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Edit/:conversationId/',
    postGroupV2GroupIdOptionalConversationsEditConversationIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/:groupId/Members/',
    getGroupV2GroupIdMembersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/AdminsAndFounder/',
    getGroupV2GroupIdAdminsAndFounderIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdSetMembershipTypeMemberTypeIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdKickIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdBanIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban/',
    postGroupV2GroupIdMembersMembershipTypeMembershipIdUnbanIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/:groupId/Banned/',
    getGroupV2GroupIdBannedIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/EditHistory/',
    getGroupV2GroupIdEditHistoryIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew/',
    postGroupV2GroupIdAdminAbdicateFoundershipMembershipTypeFounderIdNewIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/GroupV2/:groupId/Members/Pending/',
    getGroupV2GroupIdMembersPendingIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/:groupId/Members/InvitedIndividuals/',
    getGroupV2GroupIdMembersInvitedIndividualsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveAll/',
    postGroupV2GroupIdMembersApproveAllIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/DenyAll/',
    postGroupV2GroupIdMembersDenyAllIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveList/',
    postGroupV2GroupIdMembersApproveListIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId/',
    postGroupV2GroupIdMembersApproveMembershipTypeMembershipIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/DenyList/',
    postGroupV2GroupIdMembersDenyListIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/User/:membershipType/:membershipId/:filter/:groupType/',
    getGroupV2UserMembershipTypeMembershipIdFilterGroupTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/Recover/:membershipType/:membershipId/:groupType/',
    getGroupV2RecoverMembershipTypeMembershipIdGroupTypeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType/',
    getGroupV2UserPotentialMembershipTypeMembershipIdFilterGroupTypeIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId/',
    postGroupV2GroupIdMembersIndividualInviteMembershipTypeMembershipIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInviteCancel/:membershipType/:membershipId/',
    postGroupV2GroupIdMembersIndividualInviteCancelMembershipTypeMembershipIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
