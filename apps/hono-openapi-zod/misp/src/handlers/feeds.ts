import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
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
      z.object({
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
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
    validator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
    validator(
      'json',
      z.object({
        id: FeedIdSchema.exactOptional(),
        name: FeedNameSchema.exactOptional(),
        provider: FeedProviderSchema.exactOptional(),
        url: FeedUrlSchema.exactOptional(),
        rules: FeedRulesSchema.exactOptional(),
        enabled: FeedEnabledFlagSchema.exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharing_group_id: SharingGroupIdSchema.exactOptional(),
        tag_id: TagIdSchema.exactOptional(),
        source_format: FeedSourceFormatSchema.exactOptional(),
        fixed_event: FeedFixedEventSchema.exactOptional(),
        delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
        event_id: EventIdSchema.exactOptional(),
        publish: PublishedFlagSchema.exactOptional(),
        override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
        input_source: FeedInputSourceSchema.exactOptional(),
        delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
        lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
        headers: FeedHeadersSchema.exactOptional(),
        caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
        force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      }),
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
    validator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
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
    validator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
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
    validator('param', z.object({ cacheFeedsScope: z.enum(['all', 'csv', 'freetext']) })),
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
    validator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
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
