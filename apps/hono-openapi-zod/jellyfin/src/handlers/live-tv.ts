import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  NameIdPairSchema,
  ProblemDetailsSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  TimerInfoDtoSchema,
  TimerInfoDtoQueryResultSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
} from '../components'

export const liveTvHandler = new Hono()
  .get(
    '/LiveTv/ChannelMappingOptions',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      operationId: 'GetChannelMappingOptions',
      responses: {
        '200': {
          description: 'Channel mapping options returned.',
          content: {
            'application/json': { schema: resolver(ChannelMappingOptionsDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ChannelMappingOptionsDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ChannelMappingOptionsDtoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', z.object({ providerId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ChannelMappings',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      operationId: 'SetChannelMapping',
      responses: {
        '200': {
          description: 'Created channel mapping returned.',
          content: {
            'application/json': { schema: resolver(TunerChannelMappingSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(TunerChannelMappingSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(TunerChannelMappingSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('json', SetChannelMappingDtoSchema.meta({ description: 'Set channel mapping dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv channels.',
      operationId: 'GetLiveTvChannels',
      responses: {
        '200': {
          description: 'Available live tv channels returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isLiked: z.stringbool().exactOptional(),
        isDisliked: z.stringbool().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z.stringbool().default(false).exactOptional(),
        addCurrentProgram: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels/:channelId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel.',
      operationId: 'GetChannel',
      responses: {
        '200': {
          description: 'Live tv channel returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ channelId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/GuideInfo',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Get guide info.',
      operationId: 'GetGuideInfo',
      responses: {
        '200': {
          description: 'Guide info returned.',
          content: {
            'application/json': { schema: resolver(GuideInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(GuideInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(GuideInfoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Info',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv services.',
      operationId: 'GetLiveTvInfo',
      responses: {
        '200': {
          description: 'Available live tv services returned.',
          content: {
            'application/json': { schema: resolver(LiveTvInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LiveTvInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(LiveTvInfoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ListingProviders',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Adds a listings provider.',
      operationId: 'AddListingProvider',
      responses: {
        '200': {
          description: 'Created listings provider returned.',
          content: {
            'application/json': { schema: resolver(ListingsProviderInfoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator(
      'query',
      z.object({
        pw: z.string().exactOptional(),
        validateListings: z.stringbool().default(false).exactOptional(),
        validateLogin: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator('json', ListingsProviderInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/ListingProviders',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Delete listing provider.',
      operationId: 'DeleteListingProvider',
      responses: {
        '204': { description: 'Listing provider deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/Default',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets default listings provider info.',
      operationId: 'GetDefaultListingProvider',
      responses: {
        '200': {
          description: 'Default listings provider info returned.',
          content: {
            'application/json': { schema: resolver(ListingsProviderInfoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/Lineups',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available lineups.',
      operationId: 'GetLineups',
      responses: {
        '200': {
          description: 'Available lineups returned.',
          content: {
            'application/json': { schema: resolver(z.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        location: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available countries.',
      operationId: 'GetSchedulesDirectCountries',
      responses: {
        '200': {
          description: 'Available countries returned.',
          content: { 'application/json': { schema: resolver(z.file()) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveRecordings/:recordingId/stream',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording stream.',
      operationId: 'GetLiveRecordingFile',
      responses: {
        '200': {
          description: 'Recording stream returned.',
          content: { 'video/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Recording not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator('param', z.object({ recordingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      operationId: 'GetLiveStreamFile',
      responses: {
        '200': {
          description: 'Stream returned.',
          content: { 'video/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Stream not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({ streamId: z.string(), container: z.string().regex(/^[a-zA-Z0-9\-\._,|]{0,40}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetLiveTvPrograms',
      responses: {
        '200': {
          description: 'Live tv epgs returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        channelIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        minStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasAired: z.stringbool().exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        maxStartDate: z.iso.datetime({ offset: true }).exactOptional(),
        minEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxEndDate: z.iso.datetime({ offset: true }).exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        librarySeriesId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Programs',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetPrograms',
      responses: {
        '200': {
          description: 'Live tv epgs returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('json', GetProgramsDtoSchema.meta({ description: 'Get programs dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/:programId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      operationId: 'GetProgram',
      responses: {
        '200': {
          description: 'Program returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Program not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ programId: z.string() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/Recommended',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets recommended live tv epgs.',
      operationId: 'GetRecommendedPrograms',
      responses: {
        '200': {
          description: 'Recommended epgs returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        isAiring: z.stringbool().exactOptional(),
        hasAired: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets live tv recordings.',
      operationId: 'GetRecordings',
      responses: {
        '200': {
          description: 'Live tv recordings returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        channelId: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z.stringbool().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        isMovie: z.stringbool().exactOptional(),
        isSeries: z.stringbool().exactOptional(),
        isKids: z.stringbool().exactOptional(),
        isSports: z.stringbool().exactOptional(),
        isNews: z.stringbool().exactOptional(),
        isLibraryItem: z.stringbool().exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/:recordingId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording.',
      operationId: 'GetRecording',
      responses: {
        '200': {
          description: 'Recording returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ recordingId: z.uuid() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Recordings/:recordingId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Deletes a live tv recording.',
      operationId: 'DeleteRecording',
      responses: {
        '204': { description: 'Recording deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ recordingId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Folders',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      operationId: 'GetRecordingFolders',
      responses: {
        '200': {
          description: 'Recording folders returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      operationId: 'GetSeriesTimers',
      responses: {
        '200': {
          description: 'Timers returned.',
          content: {
            'application/json': { schema: resolver(SeriesTimerInfoDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(SeriesTimerInfoDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(SeriesTimerInfoDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({ sortBy: z.string().exactOptional(), sortOrder: SortOrderSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Creates a live tv series timer.',
      operationId: 'CreateSeriesTimer',
      responses: {
        '204': { description: 'Series timer info created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('json', SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      operationId: 'GetSeriesTimer',
      responses: {
        '200': {
          description: 'Series timer returned.',
          content: {
            'application/json': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(SeriesTimerInfoDtoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Series timer not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Updates a live tv series timer.',
      operationId: 'UpdateSeriesTimer',
      responses: {
        '204': { description: 'Series timer updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ timerId: z.string() })),
    validator('json', SeriesTimerInfoDtoSchema.meta({ description: 'Class SeriesTimerInfoDto.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      operationId: 'CancelSeriesTimer',
      responses: {
        '204': { description: 'Timer cancelled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
      operationId: 'GetTimers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(TimerInfoDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(TimerInfoDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(TimerInfoDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        channelId: z.string().exactOptional(),
        seriesTimerId: z.string().exactOptional(),
        isActive: z.stringbool().exactOptional(),
        isScheduled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Timers',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Creates a live tv timer.',
      operationId: 'CreateTimer',
      responses: {
        '204': { description: 'Timer created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('json', TimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets a timer.',
      operationId: 'GetTimer',
      responses: {
        '200': {
          description: 'Timer returned.',
          content: {
            'application/json': { schema: resolver(TimerInfoDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(TimerInfoDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(TimerInfoDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Updates a live tv timer.',
      operationId: 'UpdateTimer',
      responses: {
        '204': { description: 'Timer updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ timerId: z.string() })),
    validator('json', TimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      operationId: 'CancelTimer',
      responses: {
        '204': { description: 'Timer deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    }),
    validator('param', z.object({ timerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/Defaults',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      operationId: 'GetDefaultTimer',
      responses: {
        '200': {
          description: 'Default values returned.',
          content: {
            'application/json': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(SeriesTimerInfoDtoSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    validator('query', z.object({ programId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/TunerHosts',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Adds a tuner host.',
      operationId: 'AddTunerHost',
      responses: {
        '200': {
          description: 'Created tuner host returned.',
          content: {
            'application/json': { schema: resolver(TunerHostInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(TunerHostInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(TunerHostInfoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('json', TunerHostInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/TunerHosts',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Deletes a tuner host.',
      operationId: 'DeleteTunerHost',
      responses: {
        '204': { description: 'Tuner host deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/TunerHosts/Types',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      operationId: 'GetTunerHostTypes',
      responses: {
        '200': {
          description: 'Tuner host types returned.',
          content: {
            'application/json': { schema: resolver(z.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Tuners/:tunerId/Reset',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      operationId: 'ResetTuner',
      responses: {
        '204': { description: 'Tuner reset.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('param', z.object({ tunerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discover',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscoverTuners',
      responses: {
        '200': {
          description: 'Tuners returned.',
          content: {
            'application/json': { schema: resolver(z.array(TunerHostInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discvover',
    describeRoute({
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscvoverTuners',
      responses: {
        '200': {
          description: 'Tuners returned.',
          content: {
            'application/json': { schema: resolver(z.array(TunerHostInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    }),
    validator('query', z.object({ newDevicesOnly: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
