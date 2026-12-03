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
import { ForumModel } from './model'

export const forum = new Elysia()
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
  .get(
    '/Forum/GetTopicsPaged/:page/:pageSize/:group/:sort/:quickDate/:categoryFilter',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetTopicsPagedParams,
      query: ForumModel.ForumGetTopicsPagedQuery,
      response: { 200: ForumModel.ForumGetTopicsPagedResponse200 },
      detail: {
        tags: ['Forum'],
        description: 'Get topics from any forum.',
        operationId: 'Forum.GetTopicsPaged',
      },
    },
  )
  .get(
    '/Forum/GetCoreTopicsPaged/:page/:sort/:quickDate/:categoryFilter',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetCoreTopicsPagedParams,
      query: ForumModel.ForumGetCoreTopicsPagedQuery,
      response: { 200: ForumModel.ForumGetCoreTopicsPagedResponse200 },
      detail: {
        tags: ['Forum'],
        description: 'Gets a listing of all topics marked as part of the core group.',
        operationId: 'Forum.GetCoreTopicsPaged',
      },
    },
  )
  .get(
    '/Forum/GetPostsThreadedPaged/:parentPostId/:page/:pageSize/:replySize/:getParentPost/:rootThreadMode/:sortMode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetPostsThreadedPagedParams,
      query: ForumModel.ForumGetPostsThreadedPagedQuery,
      response: { 200: ForumModel.ForumGetPostsThreadedPagedResponse200 },
      detail: {
        tags: ['Forum'],
        description:
          'Returns a thread of posts at the given parent, optionally returning replies to those posts as well as the original parent.',
        operationId: 'Forum.GetPostsThreadedPaged',
      },
    },
  )
  .get(
    '/Forum/GetPostsThreadedPagedFromChild/:childPostId/:page/:pageSize/:replySize/:rootThreadMode/:sortMode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ForumModel.ForumGetPostsThreadedPagedFromChildParams,
      query: ForumModel.ForumGetPostsThreadedPagedFromChildQuery,
      response: { 200: ForumModel.ForumGetPostsThreadedPagedFromChildResponse200 },
      detail: {
        tags: ['Forum'],
        description:
          'Returns a thread of posts starting at the topicId of the input childPostId, optionally returning replies to those posts as well as the original parent.',
        operationId: 'Forum.GetPostsThreadedPagedFromChild',
      },
    },
  )
  .get('/Forum/GetPostAndParent/:childPostId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetPostAndParentParams,
    query: ForumModel.ForumGetPostAndParentQuery,
    response: { 200: ForumModel.ForumGetPostAndParentResponse200 },
    detail: {
      tags: ['Forum'],
      description: 'Returns the post specified and its immediate parent.',
      operationId: 'Forum.GetPostAndParent',
    },
  })
  .get('/Forum/GetPostAndParentAwaitingApproval/:childPostId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetPostAndParentAwaitingApprovalParams,
    query: ForumModel.ForumGetPostAndParentAwaitingApprovalQuery,
    response: { 200: ForumModel.ForumGetPostAndParentAwaitingApprovalResponse200 },
    detail: {
      tags: ['Forum'],
      description:
        'Returns the post specified and its immediate parent of posts that are awaiting approval.',
      operationId: 'Forum.GetPostAndParentAwaitingApproval',
    },
  })
  .get('/Forum/GetTopicForContent/:contentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetTopicForContentParams,
    response: { 200: ForumModel.ForumGetTopicForContentResponse200 },
    detail: {
      tags: ['Forum'],
      description: "Gets the post Id for the given content item's comments, if it exists.",
      operationId: 'Forum.GetTopicForContent',
    },
  })
  .get('/Forum/GetForumTagSuggestions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ForumModel.ForumGetForumTagSuggestionsQuery,
    response: { 200: ForumModel.ForumGetForumTagSuggestionsResponse200 },
    detail: {
      tags: ['Forum'],
      description:
        'Gets tag suggestions based on partial text entry, matching them with other tags previously used in the forums.',
      operationId: 'Forum.GetForumTagSuggestions',
    },
  })
  .get('/Forum/Poll/:topicId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ForumModel.ForumGetPollParams,
    response: { 200: ForumModel.ForumGetPollResponse200 },
    detail: {
      tags: ['Forum'],
      description: 'Gets the specified forum poll.',
      operationId: 'Forum.GetPoll',
    },
  })
  .post('/Forum/Recruit/Summaries', ({ body }) => { throw new Error('Not implemented') }, {
    body: ForumModel.ForumGetRecruitmentThreadSummariesBody,
    response: { 200: ForumModel.ForumGetRecruitmentThreadSummariesResponse200 },
    detail: {
      tags: ['Forum'],
      description:
        'Allows the caller to get a list of to 25 recruitment thread summary information objects.',
      operationId: 'Forum.GetRecruitmentThreadSummaries',
    },
  })
