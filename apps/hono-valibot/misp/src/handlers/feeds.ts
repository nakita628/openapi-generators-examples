import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .get(
    '/feeds/view/:feedId',
    sValidator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/add',
    sValidator(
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
    sValidator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    sValidator(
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
    sValidator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/disable/:feedId',
    sValidator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/cacheFeeds/:cacheFeedsScope',
    sValidator('param', v.object({ cacheFeedsScope: v.picklist(['all', 'csv', 'freetext']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/fetchFromFeed/:feedId',
    sValidator('param', v.object({ feedId: v.union([FeedIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/fetchFromAllFeeds', (c) => { throw new Error('Not implemented') })
