import { Elysia } from 'elysia'
import {
  DestinyDestinyProgressionSchema,
  DestinyDestinyProgressionResetEntrySchema,
  DestinyDestinyProgressionRewardItemSocketOverrideStateSchema,
  DestinyDestinyStatSchema,
  ForumForumRecruitmentDetailSchema,
  ForumPollResponseSchema,
  ForumPollResultSchema,
  ForumPostResponseSchema,
  ForumPostSearchResponseSchema,
  GroupsV2ClanBannerSchema,
  GroupsV2GroupFeaturesSchema,
  GroupsV2GroupMemberSchema,
  GroupsV2GroupPotentialMemberSchema,
  GroupsV2GroupResponseSchema,
  GroupsV2GroupUserInfoCardSchema,
  GroupsV2GroupV2Schema,
  GroupsV2GroupV2ClanInfoAndInvestmentSchema,
  IgnoresIgnoreResponseSchema,
  QueriesPagedQuerySchema,
  TagsModelsContractsTagResponseSchema,
  UserGeneralUserSchema,
  UserUserInfoCardSchema,
  UserUserToUserContextSchema,
} from '../../components/schemas'
import { CommunitycontentModel } from './model'

export const communitycontent = new Elysia()
  .model({
    DestinyDestinyProgression: DestinyDestinyProgressionSchema,
    DestinyDestinyProgressionResetEntry: DestinyDestinyProgressionResetEntrySchema,
    DestinyDestinyProgressionRewardItemSocketOverrideState:
      DestinyDestinyProgressionRewardItemSocketOverrideStateSchema,
    DestinyDestinyStat: DestinyDestinyStatSchema,
    ForumForumRecruitmentDetail: ForumForumRecruitmentDetailSchema,
    ForumPollResponse: ForumPollResponseSchema,
    ForumPollResult: ForumPollResultSchema,
    ForumPostResponse: ForumPostResponseSchema,
    ForumPostSearchResponse: ForumPostSearchResponseSchema,
    GroupsV2ClanBanner: GroupsV2ClanBannerSchema,
    GroupsV2GroupFeatures: GroupsV2GroupFeaturesSchema,
    GroupsV2GroupMember: GroupsV2GroupMemberSchema,
    GroupsV2GroupPotentialMember: GroupsV2GroupPotentialMemberSchema,
    GroupsV2GroupResponse: GroupsV2GroupResponseSchema,
    GroupsV2GroupUserInfoCard: GroupsV2GroupUserInfoCardSchema,
    GroupsV2GroupV2: GroupsV2GroupV2Schema,
    GroupsV2GroupV2ClanInfoAndInvestment: GroupsV2GroupV2ClanInfoAndInvestmentSchema,
    IgnoresIgnoreResponse: IgnoresIgnoreResponseSchema,
    QueriesPagedQuery: QueriesPagedQuerySchema,
    TagsModelsContractsTagResponse: TagsModelsContractsTagResponseSchema,
    UserGeneralUser: UserGeneralUserSchema,
    UserUserInfoCard: UserUserInfoCardSchema,
    UserUserToUserContext: UserUserToUserContextSchema,
  })
  .get('/CommunityContent/Get/:sort/:mediaFilter/:page', ({ params }) => { throw new Error('Not implemented') }, {
    params: CommunitycontentModel.CommunityContentGetCommunityContentParams,
    response: { 200: CommunitycontentModel.CommunityContentGetCommunityContentResponse200 },
    detail: {
      tags: ['CommunityContent'],
      description: 'Returns community content.',
      operationId: 'CommunityContent.GetCommunityContent',
    },
  })
