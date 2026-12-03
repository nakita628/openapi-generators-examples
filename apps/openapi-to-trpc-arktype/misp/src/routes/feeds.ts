import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistributionLevelIdSchema,
  EventIdSchema,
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
  FeedOverrideIDSFlagSchema,
  FeedProviderSchema,
  FeedRulesSchema,
  FeedSchema,
  FeedSourceFormatSchema,
  FeedUrlSchema,
  OrganisationIdSchema,
  PublishedFlagSchema,
  SharingGroupIdSchema,
  TagIdSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const feedsRouter = t.router({
  getFeeds: t.procedure.output(type(type({ 'Feed?': FeedSchema })).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFeedsViewFeedId: t.procedure
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'Feed?': FeedSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsAdd: t.procedure
    .input(
      type({
        'name?': FeedNameSchema,
        'provider?': FeedProviderSchema,
        'url?': FeedUrlSchema,
        'rules?': FeedRulesSchema,
        'enabled?': FeedEnabledFlagSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'tag_id?': TagIdSchema,
        'source_format?': FeedSourceFormatSchema,
        'fixed_event?': FeedFixedEventSchema,
        'delta_merge?': FeedDeltaMergeFlagSchema,
        'event_id?': EventIdSchema,
        'publish?': PublishedFlagSchema,
        'override_ids?': FeedOverrideIDSFlagSchema,
        'input_source?': FeedInputSourceSchema,
        'delete_local_file?': FeedDeleteLocalFileFlagSchema,
        'lookup_visible?': FeedLookupVisibleFlagSchema,
        'headers?': FeedHeadersSchema,
        'caching_enabled?': FeedCachingEnabledFlagSchema,
        'force_to_ids?': FeedForceToIDSFlagSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    )
    .output(type({ 'Feed?': FeedSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFeedsEditFeedId: t.procedure
    .input(
      type({
        feedId: type(FeedIdSchema).or(UUIDSchema),
        'id?': FeedIdSchema,
        'name?': FeedNameSchema,
        'provider?': FeedProviderSchema,
        'url?': FeedUrlSchema,
        'rules?': FeedRulesSchema,
        'enabled?': FeedEnabledFlagSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'tag_id?': TagIdSchema,
        'source_format?': FeedSourceFormatSchema,
        'fixed_event?': FeedFixedEventSchema,
        'delta_merge?': FeedDeltaMergeFlagSchema,
        'event_id?': EventIdSchema,
        'publish?': PublishedFlagSchema,
        'override_ids?': FeedOverrideIDSFlagSchema,
        'input_source?': FeedInputSourceSchema,
        'delete_local_file?': FeedDeleteLocalFileFlagSchema,
        'lookup_visible?': FeedLookupVisibleFlagSchema,
        'headers?': FeedHeadersSchema,
        'caching_enabled?': FeedCachingEnabledFlagSchema,
        'force_to_ids?': FeedForceToIDSFlagSchema,
        'orgc_id?': OrganisationIdSchema,
      }),
    )
    .output(type({ 'Feed?': FeedSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsEnableFeedId: t.procedure
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsDisableFeedId: t.procedure
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsCacheFeedsCacheFeedsScope: t.procedure
    .input(type({ cacheFeedsScope: "'all' | 'csv' | 'freetext'" }))
    .output(type({ 'name?': 'string', 'message?': 'string', 'url?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromFeedFeedId: t.procedure
    .input(type({ feedId: type(FeedIdSchema).or(UUIDSchema) }))
    .output(type({ 'result?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFeedsFetchFromAllFeeds: t.procedure.output(type({ 'result?': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
