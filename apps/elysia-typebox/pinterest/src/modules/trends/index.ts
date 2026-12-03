import { Elysia } from 'elysia'
import {
  FeaturedTrendSchema,
  GenderDemographicsSchema,
  InnerProductCategoriesMetricsHighlightsSchema,
  InterestsEnumSchema,
  KeywordInfoSchema,
  PinterestLibErrorSchema,
  PredictedTimeSeriesSchema,
  ProductCategoriesDemographicSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoriesMetricsHighlightsSchema,
  ProductCategoryDetailsSchema,
  ProductCategoryEnumSchema,
  ProductCategoryRegionSchema,
  TimeSeriesSchema,
  TrendingKeywordSchema,
  TrendingKeywordDemographicsSchema,
  TrendingKeywordsResponseSchema,
  TrendingPinSchema,
  TrendingProductCategorySchema,
  TrendingTopicSchema,
  TrendsAgeBucketSchema,
  TrendsAgeDistributionSchema,
  TrendsEditorialSchema,
  TrendsGenderSchema,
  TrendsGenderDistributionSchema,
} from '../../components/schemas'
import { TrendsModel } from './model'

export const trends = new Elysia()
  .model({
    FeaturedTrend: FeaturedTrendSchema,
    GenderDemographics: GenderDemographicsSchema,
    InnerProductCategoriesMetricsHighlights: InnerProductCategoriesMetricsHighlightsSchema,
    InterestsEnum: InterestsEnumSchema,
    KeywordInfo: KeywordInfoSchema,
    PinterestLibError: PinterestLibErrorSchema,
    PredictedTimeSeries: PredictedTimeSeriesSchema,
    ProductCategoriesDemographic: ProductCategoriesDemographicSchema,
    ProductCategoriesEngagementType: ProductCategoriesEngagementTypeSchema,
    ProductCategoriesMetricsHighlights: ProductCategoriesMetricsHighlightsSchema,
    ProductCategoryDetails: ProductCategoryDetailsSchema,
    ProductCategoryEnum: ProductCategoryEnumSchema,
    ProductCategoryRegion: ProductCategoryRegionSchema,
    TimeSeries: TimeSeriesSchema,
    TrendingKeyword: TrendingKeywordSchema,
    TrendingKeywordDemographics: TrendingKeywordDemographicsSchema,
    TrendingKeywordsResponse: TrendingKeywordsResponseSchema,
    TrendingPin: TrendingPinSchema,
    TrendingProductCategory: TrendingProductCategorySchema,
    TrendingTopic: TrendingTopicSchema,
    TrendsAgeBucket: TrendsAgeBucketSchema,
    TrendsAgeDistribution: TrendsAgeDistributionSchema,
    TrendsEditorial: TrendsEditorialSchema,
    TrendsGender: TrendsGenderSchema,
    TrendsGenderDistribution: TrendsGenderDistributionSchema,
  })
  .get('/trends/editorial_articles', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrendsModel.trendsEditorialArticlesListQuery,
    response: {
      200: TrendsModel.trendsEditorialArticlesListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['trends'],
      summary: 'Returns editorial articles for a given region',
      description:
        '  Get a list of published editorial articles. Translations of the editorials will be provided if available; otherwise, the default language will be English.',
      operationId: 'trends_editorial_articles/list',
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
    },
  })
  .get('/trends/keywords/:region/top/:trend_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TrendsModel.trendingKeywordsListParams,
    query: TrendsModel.trendingKeywordsListQuery,
    response: {
      200: 'TrendingKeywordsResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['keywords'],
      summary: 'List trending keywords',
      description:
        'Get the top trending search keywords among the Pinterest user audience.\n\nTrending keywords can be used to inform ad targeting, budget strategy, and creative decisions about which products and Pins will resonate with your audience.\n\nGeographic, demographic and interest-based filters are available to narrow down to the top trends among a specific audience. Multiple trend types are supported that can be used to identify newly-popular, evergreen or seasonal keywords.\n\nFor an interactive way to explore this data, please visit [trends.pinterest.com](https://trends.pinterest.com).',
      operationId: 'trending_keywords/list',
      security: [{ pinterest_oauth2: ['user_accounts:read'] }],
    },
  })
  .get('/trends/product_categories/details', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrendsModel.trendsProductCategoriesDetailsListQuery,
    response: {
      200: TrendsModel.trendsProductCategoriesDetailsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['trends'],
      summary: 'Get product category details',
      description:
        '  Enables advertisers to retrieve demographic information, related pins, and trend lines for specified product categories',
      operationId: 'trends_product_categories_details/list',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .get('/trends/product_categories/trending', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrendsModel.trendsProductCategoriesTrendingListQuery,
    response: {
      200: TrendsModel.trendsProductCategoriesTrendingListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['trends'],
      summary: 'Get a list of growing Shopping Product Categories',
      description:
        '  Get a list of growing Shopping Product Categories in ranked order allowing filtering by engagement type, vertical, age, and gender.',
      operationId: 'trends_product_categories_trending/list',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
  .get('/trends/topics/featured', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrendsModel.trendsFeaturedTopicsListQuery,
    response: {
      200: TrendsModel.trendsFeaturedTopicsListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['trends'],
      summary: 'Get featured topics',
      description:
        '  Enables advertisers to pull top five trending topics by interest and market, at full parity with the Pinterest Trends UI.',
      operationId: 'trends_featured_topics/list',
      security: [
        { pinterest_oauth2: ['user_accounts:read'] },
        { client_credentials: ['user_accounts:read'] },
      ],
    },
  })
