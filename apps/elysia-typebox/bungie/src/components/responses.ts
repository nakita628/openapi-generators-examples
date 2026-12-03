import { t } from 'elysia'
import {
  ApplicationsApiUsageSchema,
  ApplicationsApplicationSchema,
  CommonModelsCoreSettingsConfigurationSchema,
  CommonModelsCoreSystemSchema,
  ConfigClanBannerClanBannerSourceSchema,
  ConfigGroupThemeSchema,
  ConfigUserThemeSchema,
  ContentContentItemPublicContractSchema,
  ContentModelsContentTypeDescriptionSchema,
  ContentNewsArticleRssResponseSchema,
  DestinyAdvancedAwaAuthorizationResultSchema,
  DestinyAdvancedAwaInitializeResponseSchema,
  DestinyConfigDestinyManifestSchema,
  DestinyDefinitionsDestinyDefinitionSchema,
  DestinyDefinitionsDestinyEntitySearchResultSchema,
  DestinyDestinyEquipItemResultsSchema,
  DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
  DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
  DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
  DestinyHistoricalStatsDestinyClanAggregateStatSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
  DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
  DestinyHistoricalStatsDestinyLeaderboardSchema,
  DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
  DestinyMilestonesDestinyMilestoneContentSchema,
  DestinyMilestonesDestinyMilestoneSchema,
  DestinyMilestonesDestinyPublicMilestoneSchema,
  DestinyResponsesDestinyCharacterResponseSchema,
  DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
  DestinyResponsesDestinyItemChangeResponseSchema,
  DestinyResponsesDestinyItemResponseSchema,
  DestinyResponsesDestinyLinkedProfilesResponseSchema,
  DestinyResponsesDestinyProfileResponseSchema,
  DestinyResponsesDestinyPublicVendorsResponseSchema,
  DestinyResponsesDestinyVendorResponseSchema,
  DestinyResponsesDestinyVendorsResponseSchema,
  EntitiesEntityActionResultSchema,
  FireteamFireteamResponseSchema,
  ForumForumRecruitmentDetailSchema,
  ForumPostSearchResponseSchema,
  GlobalAlertSchema,
  GroupsV2GetGroupsForMemberResponseSchema,
  GroupsV2GroupApplicationResponseSchema,
  GroupsV2GroupMemberLeaveResultSchema,
  GroupsV2GroupMembershipSearchResponseSchema,
  GroupsV2GroupOptionalConversationSchema,
  GroupsV2GroupPotentialMembershipSearchResponseSchema,
  GroupsV2GroupResponseSchema,
  GroupsV2GroupSearchResponseSchema,
  GroupsV2GroupV2CardSchema,
  SearchResultOfContentItemPublicContractSchema,
  SearchResultOfFireteamResponseSchema,
  SearchResultOfFireteamSummarySchema,
  SearchResultOfGroupBanSchema,
  SearchResultOfGroupEditHistorySchema,
  SearchResultOfGroupMemberApplicationSchema,
  SearchResultOfGroupMemberSchema,
  SearchResultOfTrendingEntrySchema,
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendResponseSchema,
  TagsModelsContractsTagResponseSchema,
  TokensBungieRewardDisplaySchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserInfoCardSchema,
  UserUserMembershipDataSchema,
  UserUserSearchResponseSchema,
} from './schemas'

export const ApplicationsApiUsageResponseSchema = t.Object({
  Response: t.Optional(ApplicationsApiUsageSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const IEnumerableOfApplicationResponseSchema = t.Object({
  Response: t.Optional(t.Array(ApplicationsApplicationSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const UserGeneralUserResponseSchema = t.Object({
  Response: t.Optional(UserGeneralUserSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CEDictionaryOfBungieCredentialTypeAndstringResponseSchema = t.Object({
  Response: t.Optional(t.Record(t.String(), t.String())),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfGetCredentialTypesForAccountResponseResponseSchema = t.Object({
  Response: t.Optional(t.Array(UserModelsGetCredentialTypesForAccountResponseSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfUserThemeResponseSchema = t.Object({
  Response: t.Optional(t.Array(ConfigUserThemeSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const UserUserMembershipDataResponseSchema = t.Object({
  Response: t.Optional(UserUserMembershipDataSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const UserHardLinkedUserMembershipResponseSchema = t.Object({
  Response: t.Optional(UserHardLinkedUserMembershipSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const UserUserSearchResponseResponseSchema = t.Object({
  Response: t.Optional(UserUserSearchResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ContentModelsContentTypeDescriptionResponseSchema = t.Object({
  Response: t.Optional(ContentModelsContentTypeDescriptionSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ContentContentItemPublicContractResponseSchema = t.Object({
  Response: t.Optional(ContentContentItemPublicContractSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfContentItemPublicContractResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfContentItemPublicContractSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const IReadOnlyCollectionOfContentItemPublicContractResponseSchema = t.Object({
  Response: t.Optional(t.Object({})),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ContentNewsArticleRssResponseResponseSchema = t.Object({
  Response: t.Optional(ContentNewsArticleRssResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ForumPostSearchResponseResponseSchema = t.Object({
  Response: t.Optional(ForumPostSearchResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const Int64ResponseSchema = t.Object({
  Response: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfTagResponseResponseSchema = t.Object({
  Response: t.Optional(t.Array(TagsModelsContractsTagResponseSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CEListOfForumRecruitmentDetailResponseSchema = t.Object({
  Response: t.Optional(t.Array(ForumForumRecruitmentDetailSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DictionaryOfint32AndstringResponseSchema = t.Object({
  Response: t.Optional(t.Record(t.String(), t.String())),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfGroupThemeResponseSchema = t.Object({
  Response: t.Optional(t.Array(ConfigGroupThemeSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const BooleanResponseSchema = t.Object({
  Response: t.Optional(t.Boolean()),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfGroupV2CardResponseSchema = t.Object({
  Response: t.Optional(t.Array(GroupsV2GroupV2CardSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GroupSearchResponseResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GroupSearchResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GroupResponseResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GroupResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CEListOfGroupOptionalConversationResponseSchema = t.Object({
  Response: t.Optional(t.Array(GroupsV2GroupOptionalConversationSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const Int32ResponseSchema = t.Object({
  Response: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfGroupMemberResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfGroupMemberSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GroupMemberLeaveResultResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GroupMemberLeaveResultSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfGroupBanResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfGroupBanSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfGroupEditHistoryResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfGroupEditHistorySchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfGroupMemberApplicationResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfGroupMemberApplicationSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfEntityActionResultResponseSchema = t.Object({
  Response: t.Optional(t.Array(EntitiesEntityActionResultSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GetGroupsForMemberResponseResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GetGroupsForMemberResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GroupMembershipSearchResponseResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GroupMembershipSearchResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GroupPotentialMembershipSearchResponseResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GroupPotentialMembershipSearchResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const GroupsV2GroupApplicationResponseResponseSchema = t.Object({
  Response: t.Optional(GroupsV2GroupApplicationResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CEListOfPartnerOfferSkuHistoryResponseResponseSchema = t.Object({
  Response: t.Optional(t.Array(TokensPartnerOfferSkuHistoryResponseSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const TokensPartnerRewardHistoryResponseResponseSchema = t.Object({
  Response: t.Optional(TokensPartnerRewardHistoryResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DictionaryOfstringAndBungieRewardDisplayResponseSchema = t.Object({
  Response: t.Optional(t.Record(t.String(), TokensBungieRewardDisplaySchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyConfigDestinyManifestResponseSchema = t.Object({
  Response: t.Optional(DestinyConfigDestinyManifestSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyDefinitionResponseSchema = t.Object({
  Response: t.Optional(DestinyDefinitionsDestinyDefinitionSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const IEnumerableOfUserInfoCardResponseSchema = t.Object({
  Response: t.Optional(t.Array(UserUserInfoCardSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyLinkedProfilesResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyLinkedProfilesResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyProfileResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyProfileResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyCharacterResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyCharacterResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyMilestonesDestinyMilestoneResponseSchema = t.Object({
  Response: t.Optional(DestinyMilestonesDestinyMilestoneSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ConfigClanBannerClanBannerSourceResponseSchema = t.Object({
  Response: t.Optional(ConfigClanBannerClanBannerSourceSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyItemResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyItemResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyVendorsResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyVendorsResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyVendorResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyVendorResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyPublicVendorsResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyPublicVendorsResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyCollectibleNodeDetailResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyCollectibleNodeDetailResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyDestinyEquipItemResultsResponseSchema = t.Object({
  Response: t.Optional(DestinyDestinyEquipItemResultsSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyResponsesDestinyItemChangeResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyResponsesDestinyItemChangeResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyHistoricalStatsDestinyPostGameCarnageReportDataResponseSchema = t.Object({
  Response: t.Optional(DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ReadOnlyDictionaryOfstringAndDestinyHistoricalStatsDefinitionResponseSchema = t.Object(
  {
    Response: t.Optional(
      t.Record(t.String(), DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema),
    ),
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
  },
)

export const DestinyHistoricalStatsDestinyLeaderboardResultsResponseSchema = t.Object({
  Response: t.Optional(
    t.Record(t.String(), t.Record(t.String(), DestinyHistoricalStatsDestinyLeaderboardSchema)),
  ),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const ListOfDestinyClanAggregateStatResponseSchema = t.Object({
  Response: t.Optional(t.Array(DestinyHistoricalStatsDestinyClanAggregateStatSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyDefinitionsDestinyEntitySearchResultResponseSchema = t.Object({
  Response: t.Optional(DestinyDefinitionsDestinyEntitySearchResultSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsResultsResponseSchema = t.Object({
  Response: t.Optional(
    t.Record(t.String(), DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema),
  ),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyHistoricalStatsDestinyHistoricalStatsAccountResultResponseSchema = t.Object({
  Response: t.Optional(DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyHistoricalStatsDestinyActivityHistoryResultsResponseSchema = t.Object({
  Response: t.Optional(DestinyHistoricalStatsDestinyActivityHistoryResultsSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataResponseSchema = t.Object({
  Response: t.Optional(DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyHistoricalStatsDestinyAggregateActivityResultsResponseSchema = t.Object({
  Response: t.Optional(DestinyHistoricalStatsDestinyAggregateActivityResultsSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyMilestonesDestinyMilestoneContentResponseSchema = t.Object({
  Response: t.Optional(DestinyMilestonesDestinyMilestoneContentSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DictionaryOfuint32AndDestinyPublicMilestoneResponseSchema = t.Object({
  Response: t.Optional(t.Record(t.String(), DestinyMilestonesDestinyPublicMilestoneSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyAdvancedAwaInitializeResponseResponseSchema = t.Object({
  Response: t.Optional(DestinyAdvancedAwaInitializeResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DestinyAdvancedAwaAuthorizationResultResponseSchema = t.Object({
  Response: t.Optional(DestinyAdvancedAwaAuthorizationResultSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const TrendingTrendingCategoriesResponseSchema = t.Object({
  Response: t.Optional(TrendingTrendingCategoriesSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfTrendingEntryResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfTrendingEntrySchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const TrendingTrendingDetailResponseSchema = t.Object({
  Response: t.Optional(TrendingTrendingDetailSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfFireteamSummaryResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfFireteamSummarySchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SearchResultOfFireteamResponseResponseSchema = t.Object({
  Response: t.Optional(SearchResultOfFireteamResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const FireteamFireteamResponseResponseSchema = t.Object({
  Response: t.Optional(FireteamFireteamResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SocialFriendsBungieFriendListResponseResponseSchema = t.Object({
  Response: t.Optional(SocialFriendsBungieFriendListResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SocialFriendsBungieFriendRequestListResponseResponseSchema = t.Object({
  Response: t.Optional(SocialFriendsBungieFriendRequestListResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const SocialFriendsPlatformFriendResponseResponseSchema = t.Object({
  Response: t.Optional(SocialFriendsPlatformFriendResponseSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CEDictionaryOfstringAndstringResponseSchema = t.Object({
  Response: t.Optional(t.Record(t.String(), t.String())),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CommonModelsCoreSettingsConfigurationResponseSchema = t.Object({
  Response: t.Optional(CommonModelsCoreSettingsConfigurationSchema),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const DictionaryOfstringAndCoreSystemResponseSchema = t.Object({
  Response: t.Optional(t.Record(t.String(), CommonModelsCoreSystemSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})

export const CEListOfGlobalAlertResponseSchema = t.Object({
  Response: t.Optional(t.Array(GlobalAlertSchema)),
  ErrorCode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  ThrottleSeconds: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ErrorStatus: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  MessageData: t.Optional(t.Record(t.String(), t.String())),
  DetailedErrorTrace: t.Optional(t.String()),
})
