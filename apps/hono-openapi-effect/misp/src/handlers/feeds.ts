import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(FeedNameSchema),
          provider: Schema.optionalKey(FeedProviderSchema),
          url: Schema.optionalKey(FeedUrlSchema),
          rules: Schema.optionalKey(FeedRulesSchema),
          enabled: Schema.optionalKey(FeedEnabledFlagSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          tag_id: Schema.optionalKey(TagIdSchema),
          source_format: Schema.optionalKey(FeedSourceFormatSchema),
          fixed_event: Schema.optionalKey(FeedFixedEventSchema),
          delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
          event_id: Schema.optionalKey(EventIdSchema),
          publish: Schema.optionalKey(PublishedFlagSchema),
          override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
          input_source: Schema.optionalKey(FeedInputSourceSchema),
          delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
          lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
          headers: Schema.optionalKey(FeedHeadersSchema),
          caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
          force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
          orgc_id: Schema.optionalKey(OrganisationIdSchema),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(FeedIdSchema),
          name: Schema.optionalKey(FeedNameSchema),
          provider: Schema.optionalKey(FeedProviderSchema),
          url: Schema.optionalKey(FeedUrlSchema),
          rules: Schema.optionalKey(FeedRulesSchema),
          enabled: Schema.optionalKey(FeedEnabledFlagSchema),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
          tag_id: Schema.optionalKey(TagIdSchema),
          source_format: Schema.optionalKey(FeedSourceFormatSchema),
          fixed_event: Schema.optionalKey(FeedFixedEventSchema),
          delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
          event_id: Schema.optionalKey(EventIdSchema),
          publish: Schema.optionalKey(PublishedFlagSchema),
          override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
          input_source: Schema.optionalKey(FeedInputSourceSchema),
          delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
          lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
          headers: Schema.optionalKey(FeedHeadersSchema),
          caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
          force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
          orgc_id: Schema.optionalKey(OrganisationIdSchema),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cacheFeedsScope: Schema.Literals(['all', 'csv', 'freetext']) }),
      ),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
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
