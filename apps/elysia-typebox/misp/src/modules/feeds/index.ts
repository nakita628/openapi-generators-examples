import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  FeedSchema,
  FeedCacheTimestampSchema,
  FeedCachingEnabledFlagSchema,
  FeedDeleteLocalFileFlagSchema,
  FeedDeltaMergeFlagSchema,
  FeedEnabledFlagSchema,
  FeedFixedEventSchema,
  FeedForceToIDSFlagSchema,
  FeedHeadersSchema,
  FeedIdSchema,
  FeedInputSourceSchema,
  FeedLookupVisibleFlagSchema,
  FeedNameSchema,
  FeedNoIdSchema,
  FeedOverrideIDSFlagSchema,
  FeedProviderSchema,
  FeedRulesSchema,
  FeedSettingsSchema,
  FeedSourceFormatSchema,
  FeedUrlSchema,
  IsDefaultSchema,
  NotFoundApiErrorSchema,
  OrganisationIdSchema,
  PublishedFlagSchema,
  SharingGroupIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  TagIdSchema,
  TimestampSchema,
  UnauthorizedApiErrorSchema,
} from '../../components/schemas'
import { FeedsModel } from './model'

export const feeds = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    DistributionLevelId: DistributionLevelIdSchema,
    EventId: EventIdSchema,
    Feed: FeedSchema,
    FeedCacheTimestamp: FeedCacheTimestampSchema,
    FeedCachingEnabledFlag: FeedCachingEnabledFlagSchema,
    FeedDeleteLocalFileFlag: FeedDeleteLocalFileFlagSchema,
    FeedDeltaMergeFlag: FeedDeltaMergeFlagSchema,
    FeedEnabledFlag: FeedEnabledFlagSchema,
    FeedFixedEvent: FeedFixedEventSchema,
    FeedForceToIDSFlag: FeedForceToIDSFlagSchema,
    FeedHeaders: FeedHeadersSchema,
    FeedId: FeedIdSchema,
    FeedInputSource: FeedInputSourceSchema,
    FeedLookupVisibleFlag: FeedLookupVisibleFlagSchema,
    FeedName: FeedNameSchema,
    FeedNoId: FeedNoIdSchema,
    FeedOverrideIDSFlag: FeedOverrideIDSFlagSchema,
    FeedProvider: FeedProviderSchema,
    FeedRules: FeedRulesSchema,
    FeedSettings: FeedSettingsSchema,
    FeedSourceFormat: FeedSourceFormatSchema,
    FeedUrl: FeedUrlSchema,
    IsDefault: IsDefaultSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    OrganisationId: OrganisationIdSchema,
    PublishedFlag: PublishedFlagSchema,
    SharingGroupId: SharingGroupIdSchema,
    SharingGroupIntId: SharingGroupIntIdSchema,
    SharingGroupUuidId: SharingGroupUuidIdSchema,
    TagId: TagIdSchema,
    Timestamp: TimestampSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
  })
  .get('/feeds', () => { throw new Error('Not implemented') }, {
    response: {
      200: FeedsModel.getFeedsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Get a list of feeds', operationId: 'getFeeds' },
  })
  .get('/feeds/view/:feedId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.getFeedByIdParams,
    response: {
      200: FeedsModel.getFeedByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Get a feed by ID', operationId: 'getFeedById' },
  })
  .post('/feeds/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: FeedsModel.addFeedBody,
    response: {
      200: FeedsModel.addFeedResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Add a feed', operationId: 'addFeed' },
  })
  .put('/feeds/edit/:feedId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.editFeedParams,
    body: FeedsModel.editFeedBody,
    response: {
      200: FeedsModel.editFeedResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Edit a feed', operationId: 'editFeed' },
  })
  .post('/feeds/enable/:feedId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.enableFeedParams,
    response: {
      200: FeedsModel.enableFeedResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Enable feed', operationId: 'enableFeed' },
  })
  .post('/feeds/disable/:feedId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.disableFeedParams,
    response: {
      200: FeedsModel.disableFeedResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Disable feed', operationId: 'disableFeed' },
  })
  .post('/feeds/cacheFeeds/:cacheFeedsScope', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.cacheFeedsParams,
    response: {
      200: FeedsModel.cacheFeedsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Cache feeds', operationId: 'cacheFeeds' },
  })
  .post('/feeds/fetchFromFeed/:feedId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeedsModel.fetchFromFeedParams,
    response: {
      200: FeedsModel.fetchFromFeedResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Fetch from feed by ID', operationId: 'fetchFromFeed' },
  })
  .post('/feeds/fetchFromAllFeeds', () => { throw new Error('Not implemented') }, {
    response: {
      200: FeedsModel.fetchFromAllFeedsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['Feeds'], summary: 'Fetch from all feeds', operationId: 'fetchFromAllFeeds' },
  })
