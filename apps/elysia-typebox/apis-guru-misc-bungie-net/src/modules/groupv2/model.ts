import { t, type UnwrapSchema } from 'elysia'

export const Groupv2Model = {
  GroupV2GetUserClanInviteSettingParams: t.Object({
    mType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetGroupByNameParams: t.Object({
    groupName: t.String(),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetRecommendedGroupsParams: t.Object({
    createDateRange: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2RecoverGroupForFounderParams: t.Object({
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetPotentialGroupsForMemberParams: t.Object({
    filter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetGroupsForMemberParams: t.Object({
    filter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2AbdicateFoundershipParams: t.Object({
    founderIdNew: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetAdminsAndFounderOfGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetAdminsAndFounderOfGroupQuery: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetBannedMembersOfGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetBannedMembersOfGroupQuery: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2EditGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditClanBannerParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditFounderOptionsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetMembersOfGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetMembersOfGroupQuery: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    memberType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nameSearch: t.Optional(t.String()),
  }),
  GroupV2ApprovePendingParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2ApproveAllPendingParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2ApprovePendingForListParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2DenyAllPendingParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2DenyPendingForListParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2IndividualGroupInviteParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2IndividualGroupInviteCancelParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetInvitedIndividualsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetInvitedIndividualsQuery: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetPendingMembershipsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetPendingMembershipsQuery: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2BanMemberParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2KickMemberParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2EditGroupMembershipParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    memberType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2UnbanMemberParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetGroupOptionalConversationsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2AddOptionalConversationParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditOptionalConversationParams: t.Object({
    conversationId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type Groupv2Model = {
  [k in keyof typeof Groupv2Model]: UnwrapSchema<(typeof Groupv2Model)[k]>
}
