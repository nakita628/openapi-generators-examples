import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const feedsHandler = new Hono()
  .get('/feeds', (c) => { throw new Error('Not implemented') })
  .get(
    '/feeds/view/:feedId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/add',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/disable/:feedId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/cacheFeeds/:cacheFeedsScope',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cacheFeedsScope: Schema.Literals(['all', 'csv', 'freetext']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/feeds/fetchFromFeed/:feedId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ feedId: Schema.Union([FeedIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/feeds/fetchFromAllFeeds', (c) => { throw new Error('Not implemented') })
