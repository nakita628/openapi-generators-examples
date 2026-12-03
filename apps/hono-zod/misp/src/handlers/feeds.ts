import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .get(
    '/feeds/view/:feedId',
    sValidator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/add',
    sValidator(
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
    sValidator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
    sValidator(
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
    sValidator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/disable/:feedId',
    sValidator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/cacheFeeds/:cacheFeedsScope',
    sValidator('param', z.object({ cacheFeedsScope: z.enum(['all', 'csv', 'freetext']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/fetchFromFeed/:feedId',
    sValidator('param', z.object({ feedId: z.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/fetchFromAllFeeds', (c) => { throw new Error('Not implemented') })
