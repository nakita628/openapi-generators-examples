import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
} from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .get(
    '/feeds/view/:feedId',
    tbValidator('param', Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/add',
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(FeedNameSchema),
        provider: Type.Optional(FeedProviderSchema),
        url: Type.Optional(FeedUrlSchema),
        rules: Type.Optional(FeedRulesSchema),
        enabled: Type.Optional(FeedEnabledFlagSchema),
        distribution: Type.Optional(DistributionLevelIdSchema),
        sharing_group_id: Type.Optional(SharingGroupIdSchema),
        tag_id: Type.Optional(TagIdSchema),
        source_format: Type.Optional(FeedSourceFormatSchema),
        fixed_event: Type.Optional(FeedFixedEventSchema),
        delta_merge: Type.Optional(FeedDeltaMergeFlagSchema),
        event_id: Type.Optional(EventIdSchema),
        publish: Type.Optional(PublishedFlagSchema),
        override_ids: Type.Optional(FeedOverrideIDSFlagSchema),
        input_source: Type.Optional(FeedInputSourceSchema),
        delete_local_file: Type.Optional(FeedDeleteLocalFileFlagSchema),
        lookup_visible: Type.Optional(FeedLookupVisibleFlagSchema),
        headers: Type.Optional(FeedHeadersSchema),
        caching_enabled: Type.Optional(FeedCachingEnabledFlagSchema),
        force_to_ids: Type.Optional(FeedForceToIDSFlagSchema),
        orgc_id: Type.Optional(OrganisationIdSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/feeds/edit/:feedId',
    tbValidator('param', Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(FeedIdSchema),
        name: Type.Optional(FeedNameSchema),
        provider: Type.Optional(FeedProviderSchema),
        url: Type.Optional(FeedUrlSchema),
        rules: Type.Optional(FeedRulesSchema),
        enabled: Type.Optional(FeedEnabledFlagSchema),
        distribution: Type.Optional(DistributionLevelIdSchema),
        sharing_group_id: Type.Optional(SharingGroupIdSchema),
        tag_id: Type.Optional(TagIdSchema),
        source_format: Type.Optional(FeedSourceFormatSchema),
        fixed_event: Type.Optional(FeedFixedEventSchema),
        delta_merge: Type.Optional(FeedDeltaMergeFlagSchema),
        event_id: Type.Optional(EventIdSchema),
        publish: Type.Optional(PublishedFlagSchema),
        override_ids: Type.Optional(FeedOverrideIDSFlagSchema),
        input_source: Type.Optional(FeedInputSourceSchema),
        delete_local_file: Type.Optional(FeedDeleteLocalFileFlagSchema),
        lookup_visible: Type.Optional(FeedLookupVisibleFlagSchema),
        headers: Type.Optional(FeedHeadersSchema),
        caching_enabled: Type.Optional(FeedCachingEnabledFlagSchema),
        force_to_ids: Type.Optional(FeedForceToIDSFlagSchema),
        orgc_id: Type.Optional(OrganisationIdSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/enable/:feedId',
    tbValidator('param', Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/disable/:feedId',
    tbValidator('param', Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/cacheFeeds/:cacheFeedsScope',
    tbValidator(
      'param',
      Type.Object({
        cacheFeedsScope: Type.Union([
          Type.Literal('all'),
          Type.Literal('csv'),
          Type.Literal('freetext'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/fetchFromFeed/:feedId',
    tbValidator('param', Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/fetchFromAllFeeds', (c) => { throw new Error('Not implemented') })
