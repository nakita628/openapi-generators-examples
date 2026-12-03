import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(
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
      toStandardSchemaV1(Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
      toStandardSchemaV1(Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(
        Type.Object({
          cacheFeedsScope: Type.Union([
            Type.Literal('all'),
            Type.Literal('csv'),
            Type.Literal('freetext'),
          ]),
        }),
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
      toStandardSchemaV1(Type.Object({ feedId: Type.Union([FeedIdSchema, UUIDSchema]) })),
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
