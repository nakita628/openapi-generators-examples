import { Elysia } from 'elysia'
import {
  ContentCommentSummarySchema,
  ContentContentItemPublicContractSchema,
  ContentContentRepresentationSchema,
  DestinyActivitiesDestinyPublicActivityStatusSchema,
  DestinyDestinyItemQuantitySchema,
  DestinyMilestonesDestinyMilestoneContentSchema,
  DestinyMilestonesDestinyMilestoneContentItemCategorySchema,
  DestinyMilestonesDestinyPublicMilestoneSchema,
  DestinyMilestonesDestinyPublicMilestoneActivitySchema,
  DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema,
  DestinyMilestonesDestinyPublicMilestoneChallengeSchema,
  DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema,
  DestinyMilestonesDestinyPublicMilestoneQuestSchema,
  DestinyMilestonesDestinyPublicMilestoneVendorSchema,
  IgnoresIgnoreResponseSchema,
  QueriesPagedQuerySchema,
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingCategorySchema,
  TrendingTrendingDetailSchema,
  TrendingTrendingEntrySchema,
  TrendingTrendingEntryCommunityCreationSchema,
  TrendingTrendingEntryDestinyActivitySchema,
  TrendingTrendingEntryDestinyItemSchema,
  TrendingTrendingEntryDestinyRitualSchema,
  TrendingTrendingEntryNewsSchema,
  TrendingTrendingEntrySupportArticleSchema,
  UserGeneralUserSchema,
  UserUserToUserContextSchema,
} from '../../components/schemas'
import { TrendingModel } from './model'

export const trending = new Elysia()
  .model({
    ContentCommentSummary: ContentCommentSummarySchema,
    ContentContentItemPublicContract: ContentContentItemPublicContractSchema,
    ContentContentRepresentation: ContentContentRepresentationSchema,
    DestinyActivitiesDestinyPublicActivityStatus:
      DestinyActivitiesDestinyPublicActivityStatusSchema,
    DestinyDestinyItemQuantity: DestinyDestinyItemQuantitySchema,
    DestinyMilestonesDestinyMilestoneContent: DestinyMilestonesDestinyMilestoneContentSchema,
    DestinyMilestonesDestinyMilestoneContentItemCategory:
      DestinyMilestonesDestinyMilestoneContentItemCategorySchema,
    DestinyMilestonesDestinyPublicMilestone: DestinyMilestonesDestinyPublicMilestoneSchema,
    DestinyMilestonesDestinyPublicMilestoneActivity:
      DestinyMilestonesDestinyPublicMilestoneActivitySchema,
    DestinyMilestonesDestinyPublicMilestoneActivityVariant:
      DestinyMilestonesDestinyPublicMilestoneActivityVariantSchema,
    DestinyMilestonesDestinyPublicMilestoneChallenge:
      DestinyMilestonesDestinyPublicMilestoneChallengeSchema,
    DestinyMilestonesDestinyPublicMilestoneChallengeActivity:
      DestinyMilestonesDestinyPublicMilestoneChallengeActivitySchema,
    DestinyMilestonesDestinyPublicMilestoneQuest:
      DestinyMilestonesDestinyPublicMilestoneQuestSchema,
    DestinyMilestonesDestinyPublicMilestoneVendor:
      DestinyMilestonesDestinyPublicMilestoneVendorSchema,
    IgnoresIgnoreResponse: IgnoresIgnoreResponseSchema,
    QueriesPagedQuery: QueriesPagedQuerySchema,
    SearchResultOfTrendingEntry: SearchResultOfTrendingEntrySchema,
    TrendingTrendingCategories: TrendingTrendingCategoriesSchema,
    TrendingTrendingCategory: TrendingTrendingCategorySchema,
    TrendingTrendingDetail: TrendingTrendingDetailSchema,
    TrendingTrendingEntry: TrendingTrendingEntrySchema,
    TrendingTrendingEntryCommunityCreation: TrendingTrendingEntryCommunityCreationSchema,
    TrendingTrendingEntryDestinyActivity: TrendingTrendingEntryDestinyActivitySchema,
    TrendingTrendingEntryDestinyItem: TrendingTrendingEntryDestinyItemSchema,
    TrendingTrendingEntryDestinyRitual: TrendingTrendingEntryDestinyRitualSchema,
    TrendingTrendingEntryNews: TrendingTrendingEntryNewsSchema,
    TrendingTrendingEntrySupportArticle: TrendingTrendingEntrySupportArticleSchema,
    UserGeneralUser: UserGeneralUserSchema,
    UserUserToUserContext: UserUserToUserContextSchema,
  })
  .get('/Trending/Categories', () => { throw new Error('Not implemented') }, {
    response: { 200: TrendingModel.TrendingGetTrendingCategoriesResponse200 },
    detail: {
      tags: ['Trending'],
      description:
        'Returns trending items for Bungie.net, collapsed into the first page of items per category. For pagination within a category, call GetTrendingCategory.',
      operationId: 'Trending.GetTrendingCategories',
    },
  })
  .get('/Trending/Categories/:categoryId/:pageNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrendingModel.TrendingGetTrendingCategoryParams,
    response: { 200: TrendingModel.TrendingGetTrendingCategoryResponse200 },
    detail: {
      tags: ['Trending'],
      description: 'Returns paginated lists of trending items for a category.',
      operationId: 'Trending.GetTrendingCategory',
    },
  })
  .get('/Trending/Details/:trendingEntryType/:identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrendingModel.TrendingGetTrendingEntryDetailParams,
    response: { 200: TrendingModel.TrendingGetTrendingEntryDetailResponse200 },
    detail: {
      tags: ['Trending'],
      description:
        'Returns the detailed results for a specific trending entry. Note that trending entries are uniquely identified by a combination of *both* the TrendingEntryType *and* the identifier: the identifier alone is not guaranteed to be globally unique.',
      operationId: 'Trending.GetTrendingEntryDetail',
    },
  })
