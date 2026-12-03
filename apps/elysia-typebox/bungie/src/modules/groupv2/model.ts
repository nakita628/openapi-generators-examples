import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigGroupThemeSchema,
  EntitiesEntityActionResultSchema,
  GroupsV2GetGroupsForMemberResponseSchema,
  GroupsV2GroupApplicationResponseSchema,
  GroupsV2GroupMemberLeaveResultSchema,
  GroupsV2GroupMembershipSearchResponseSchema,
  GroupsV2GroupOptionalConversationSchema,
  GroupsV2GroupPotentialMembershipSearchResponseSchema,
  GroupsV2GroupResponseSchema,
  GroupsV2GroupSearchResponseSchema,
  GroupsV2GroupV2CardSchema,
  SearchResultOfGroupBanSchema,
  SearchResultOfGroupEditHistorySchema,
  SearchResultOfGroupMemberSchema,
  SearchResultOfGroupMemberApplicationSchema,
} from '../../components/schemas'

export const Groupv2Model = {
  GroupV2GetAvailableAvatarsResponse200: t.Object({
    Response: t.Optional(t.Record(t.String(), t.String())),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetAvailableThemesResponse200: t.Object({
    Response: t.Optional(t.Array(ConfigGroupThemeSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetUserClanInviteSettingParams: t.Object({
    mType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2GetUserClanInviteSettingResponse200: t.Object({
    Response: t.Optional(t.Boolean()),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetRecommendedGroupsParams: t.Object({
    createDateRange: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetRecommendedGroupsResponse200: t.Object({
    Response: t.Optional(t.Array(GroupsV2GroupV2CardSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GroupSearchResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupSearchResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetGroupResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetGroupByNameParams: t.Object({
    groupName: t.String(),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GroupV2GetGroupByNameResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetGroupByNameV2Response200: t.Object({
    Response: t.Optional(GroupsV2GroupResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetGroupOptionalConversationsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetGroupOptionalConversationsResponse200: t.Object({
    Response: t.Optional(t.Array(GroupsV2GroupOptionalConversationSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2EditGroupParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditGroupResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2EditClanBannerParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditClanBannerResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2EditFounderOptionsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditFounderOptionsResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2AddOptionalConversationParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2AddOptionalConversationResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2EditOptionalConversationParams: t.Object({
    conversationId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2EditOptionalConversationResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetMembersOfGroupParams: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetMembersOfGroupQuery: t.Object({
    memberType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
      }),
    ),
    nameSearch: t.Optional(t.String()),
  }),
  GroupV2GetMembersOfGroupResponse200: t.Object({
    Response: t.Optional(SearchResultOfGroupMemberSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetAdminsAndFounderOfGroupParams: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetAdminsAndFounderOfGroupResponse200: t.Object({
    Response: t.Optional(SearchResultOfGroupMemberSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2EditGroupMembershipParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
    memberType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
    }),
  }),
  GroupV2EditGroupMembershipResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2KickMemberParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2KickMemberResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupMemberLeaveResultSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2BanMemberParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2BanMemberResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2UnbanMemberParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2UnbanMemberResponse200: t.Object({
    Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetBannedMembersOfGroupParams: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetBannedMembersOfGroupResponse200: t.Object({
    Response: t.Optional(SearchResultOfGroupBanSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetGroupEditHistoryParams: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetGroupEditHistoryResponse200: t.Object({
    Response: t.Optional(SearchResultOfGroupEditHistorySchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2AbdicateFoundershipParams: t.Object({
    founderIdNew: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2AbdicateFoundershipResponse200: t.Object({
    Response: t.Optional(t.Boolean()),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetPendingMembershipsParams: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetPendingMembershipsResponse200: t.Object({
    Response: t.Optional(SearchResultOfGroupMemberApplicationSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetInvitedIndividualsParams: t.Object({
    currentpage: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2GetInvitedIndividualsResponse200: t.Object({
    Response: t.Optional(SearchResultOfGroupMemberApplicationSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2ApproveAllPendingParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2ApproveAllPendingResponse200: t.Object({
    Response: t.Optional(t.Array(EntitiesEntityActionResultSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2DenyAllPendingParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2DenyAllPendingResponse200: t.Object({
    Response: t.Optional(t.Array(EntitiesEntityActionResultSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2ApprovePendingForListParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2ApprovePendingForListResponse200: t.Object({
    Response: t.Optional(t.Array(EntitiesEntityActionResultSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2ApprovePendingParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2ApprovePendingResponse200: t.Object({
    Response: t.Optional(t.Boolean()),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2DenyPendingForListParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GroupV2DenyPendingForListResponse200: t.Object({
    Response: t.Optional(t.Array(EntitiesEntityActionResultSchema)),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetGroupsForMemberParams: t.Object({
    filter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2GetGroupsForMemberResponse200: t.Object({
    Response: t.Optional(GroupsV2GetGroupsForMemberResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2RecoverGroupForFounderParams: t.Object({
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2RecoverGroupForFounderResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupMembershipSearchResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2GetPotentialGroupsForMemberParams: t.Object({
    filter: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    groupType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2GetPotentialGroupsForMemberResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupPotentialMembershipSearchResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2IndividualGroupInviteParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2IndividualGroupInviteResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupApplicationResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  GroupV2IndividualGroupInviteCancelParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
    }),
  }),
  GroupV2IndividualGroupInviteCancelResponse200: t.Object({
    Response: t.Optional(GroupsV2GroupApplicationResponseSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type Groupv2Model = {
  [k in keyof typeof Groupv2Model]: UnwrapSchema<(typeof Groupv2Model)[k]>
}
