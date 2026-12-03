import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EventIdSchema,
  TagIdSchema,
  OrganisationIdSchema,
  FeedIdSchema,
  FeedNameSchema,
  FeedSourceFormatSchema,
  FeedInputSourceSchema,
  FeedHeadersSchema,
  FeedRulesSchema,
  FeedUrlSchema,
  FeedFixedEventSchema,
  FeedDeltaMergeFlagSchema,
  FeedProviderSchema,
  FeedOverrideIDSFlagSchema,
  FeedDeleteLocalFileFlagSchema,
  FeedLookupVisibleFlagSchema,
  FeedCachingEnabledFlagSchema,
  FeedForceToIDSFlagSchema,
  FeedEnabledFlagSchema,
  SharingGroupIdSchema,
  DistributionLevelIdSchema,
  UUIDSchema,
  PublishedFlagSchema,
  FeedListResponseResponse,
  FeedResponseResponse,
  EnableFeedResponseResponse,
  DisableFeedResponseResponse,
  CacheFeedsResponseResponse,
  FetchFromFeedResponseResponse,
  FetchFromAllFeedsResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const feedsHandler = new Hono()
  .get(
    '/feeds',
    describeRoute({
      summary: 'Get a list of feeds',
      operationId: 'getFeeds',
      tags: ['Feeds'],
      responses: {
        '200': FeedListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/feeds/view/:feedId',
    describeRoute({
      summary: 'Get a feed by ID',
      operationId: 'getFeedById',
      tags: ['Feeds'],
      responses: {
        '200': FeedResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/add',
    describeRoute({
      summary: 'Add a feed',
      operationId: 'addFeed',
      tags: ['Feeds'],
      responses: {
        '200': FeedResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      v.partial(
        v.object({
          name: FeedNameSchema,
          provider: FeedProviderSchema,
          url: FeedUrlSchema,
          rules: FeedRulesSchema,
          enabled: FeedEnabledFlagSchema,
          distribution: DistributionLevelIdSchema,
          sharing_group_id: SharingGroupIdSchema,
          tag_id: TagIdSchema,
          source_format: FeedSourceFormatSchema,
          fixed_event: FeedFixedEventSchema,
          delta_merge: FeedDeltaMergeFlagSchema,
          event_id: EventIdSchema,
          publish: PublishedFlagSchema,
          override_ids: FeedOverrideIDSFlagSchema,
          input_source: FeedInputSourceSchema,
          delete_local_file: FeedDeleteLocalFileFlagSchema,
          lookup_visible: FeedLookupVisibleFlagSchema,
          headers: FeedHeadersSchema,
          caching_enabled: FeedCachingEnabledFlagSchema,
          force_to_ids: FeedForceToIDSFlagSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feeds/edit/:feedId',
    describeRoute({
      summary: 'Edit a feed',
      operationId: 'editFeed',
      tags: ['Feeds'],
      responses: {
        '200': FeedResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    validator(
      'json',
      v.partial(
        v.object({
          id: FeedIdSchema,
          name: FeedNameSchema,
          provider: FeedProviderSchema,
          url: FeedUrlSchema,
          rules: FeedRulesSchema,
          enabled: FeedEnabledFlagSchema,
          distribution: DistributionLevelIdSchema,
          sharing_group_id: SharingGroupIdSchema,
          tag_id: TagIdSchema,
          source_format: FeedSourceFormatSchema,
          fixed_event: FeedFixedEventSchema,
          delta_merge: FeedDeltaMergeFlagSchema,
          event_id: EventIdSchema,
          publish: PublishedFlagSchema,
          override_ids: FeedOverrideIDSFlagSchema,
          input_source: FeedInputSourceSchema,
          delete_local_file: FeedDeleteLocalFileFlagSchema,
          lookup_visible: FeedLookupVisibleFlagSchema,
          headers: FeedHeadersSchema,
          caching_enabled: FeedCachingEnabledFlagSchema,
          force_to_ids: FeedForceToIDSFlagSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/enable/:feedId',
    describeRoute({
      summary: 'Enable feed',
      operationId: 'enableFeed',
      tags: ['Feeds'],
      responses: {
        '200': EnableFeedResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/disable/:feedId',
    describeRoute({
      summary: 'Disable feed',
      operationId: 'disableFeed',
      tags: ['Feeds'],
      responses: {
        '200': DisableFeedResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/cacheFeeds/:cacheFeedsScope',
    describeRoute({
      summary: 'Cache feeds',
      operationId: 'cacheFeeds',
      tags: ['Feeds'],
      responses: {
        '200': CacheFeedsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ cacheFeedsScope: v.picklist(['all', 'csv', 'freetext']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/fetchFromFeed/:feedId',
    describeRoute({
      summary: 'Fetch from feed by ID',
      operationId: 'fetchFromFeed',
      tags: ['Feeds'],
      responses: {
        '200': FetchFromFeedResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/fetchFromAllFeeds',
    describeRoute({
      summary: 'Fetch from all feeds',
      operationId: 'fetchFromAllFeeds',
      tags: ['Feeds'],
      responses: {
        '200': FetchFromAllFeedsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
