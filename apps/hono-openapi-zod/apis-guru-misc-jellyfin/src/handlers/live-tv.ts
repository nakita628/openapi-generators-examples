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
      operationId: 'GetChannelMappingOptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ChannelMappingOptionsDtoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ChannelMappingOptionsDtoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ChannelMappingOptionsDtoSchema),
            },
          },
          description: 'Channel mapping options returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get channel mapping options.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        providerId: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ChannelMappings',
    describeRoute({
      operationId: 'SetChannelMapping',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TunerChannelMappingSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(TunerChannelMappingSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(TunerChannelMappingSchema),
            },
          },
          description: 'Created channel mapping returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Set channel mappings.',
      tags: ['LiveTv'],
    }),
    validator('json', SetChannelMappingDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels',
    describeRoute({
      operationId: 'GetLiveTvChannels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Available live tv channels returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available live tv channels.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        type: ChannelTypeSchema.exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are favorites, or not.' }),
          )
          .exactOptional(),
        isLiked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are liked, or not.' }),
          )
          .exactOptional(),
        isDisliked: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by channels that are disliked, or not.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: '"Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Optional. Key to sort by.' }),
          )
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
        enableFavoriteSorting: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Optional. Incorporate favorite and like status into channel sorting.',
          })
          .exactOptional(),
        addCurrentProgram: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Adds current program info to each channel.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Channels/:channelId',
    describeRoute({
      operationId: 'GetChannel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
          description: 'Live tv channel returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a live tv channel.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ channelId: z.uuid().meta({ description: 'Channel id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/GuideInfo',
    describeRoute({
      operationId: 'GetGuideInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GuideInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(GuideInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(GuideInfoSchema) },
          },
          description: 'Guid info returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get guid info.',
      tags: ['LiveTv'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Info',
    describeRoute({
      operationId: 'GetLiveTvInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiveTvInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(LiveTvInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(LiveTvInfoSchema) },
          },
          description: 'Available live tv services returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available live tv services.',
      tags: ['LiveTv'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/ListingProviders',
    describeRoute({
      operationId: 'AddListingProvider',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListingsProviderInfoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
          },
          description: 'Created listings provider returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds a listings provider.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        pw: z.string().nullable().meta({ description: 'Password.' }).exactOptional(),
        validateListings: z
          .stringbool()
          .default(false)
          .meta({ description: 'Validate listings.' })
          .exactOptional(),
        validateLogin: z
          .stringbool()
          .default(false)
          .meta({ description: 'Validate login.' })
          .exactOptional(),
      }),
    ),
    validator('json', ListingsProviderInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/ListingProviders',
    describeRoute({
      operationId: 'DeleteListingProvider',
      responses: {
        '204': { description: 'Listing provider deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Delete listing provider.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'Listing provider id.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/Default',
    describeRoute({
      operationId: 'GetDefaultListingProvider',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListingsProviderInfoSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(ListingsProviderInfoSchema),
            },
          },
          description: 'Default listings provider info returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets default listings provider info.',
      tags: ['LiveTv'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/Lineups',
    describeRoute({
      operationId: 'GetLineups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
          },
          description: 'Available lineups returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available lineups.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'Provider id.' }).exactOptional(),
        type: z.string().nullable().meta({ description: 'Provider type.' }).exactOptional(),
        location: z.string().nullable().meta({ description: 'Location.' }).exactOptional(),
        country: z.string().nullable().meta({ description: 'Country.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    describeRoute({
      operationId: 'GetSchedulesDirectCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.file()) } },
          description: 'Available countries returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available countries.',
      tags: ['LiveTv'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveRecordings/:recordingId/stream',
    describeRoute({
      operationId: 'GetLiveRecordingFile',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Recording stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Recording not found.',
        },
      },
      summary: 'Gets a live tv recording stream.',
      tags: ['LiveTv'],
    }),
    validator(
      'param',
      z.object({ recordingId: z.string().meta({ description: 'Recording id.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    describeRoute({
      operationId: 'GetLiveStreamFile',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(z.file()) } },
          description: 'Stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Stream not found.',
        },
      },
      summary: 'Gets a live tv channel stream.',
      tags: ['LiveTv'],
    }),
    validator(
      'param',
      z.object({
        streamId: z.string().meta({ description: 'Stream id.' }),
        container: z.string().meta({ description: 'Container type.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs',
    describeRoute({
      operationId: 'GetLiveTvPrograms',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Live tv epgs returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available live tv epgs.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        channelIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The channels to return guide information for.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id.' })
          .exactOptional(),
        minStartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere start date.' })
          .exactOptional(),
        hasAired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
          )
          .exactOptional(),
        maxStartDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere start date.' })
          .exactOptional(),
        minEndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The minimum premiere end date.' })
          .exactOptional(),
        maxEndDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Optional. The maximum premiere end date.' })
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
          })
          .exactOptional(),
        sortOrder: z
          .string()
          .nullable()
          .meta({ description: 'Sort Order - Ascending,Descending.' })
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'The genres to return guide information for.' }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The genre ids to return guide information for.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by series timer id.' })
          .exactOptional(),
        librarySeriesId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by library series id.' })
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Programs',
    describeRoute({
      operationId: 'GetPrograms',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Live tv epgs returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets available live tv epgs.',
      tags: ['LiveTv'],
    }),
    validator('json', GetProgramsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/Recommended',
    describeRoute({
      operationId: 'GetRecommendedPrograms',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Recommended epgs returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets recommended live tv epgs.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. filter by user id.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        isAiring: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that are currently airing, or not.',
              }),
          )
          .exactOptional(),
        hasAired: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by programs that have completed airing, or not.',
              }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'The genres to return guide information for.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Retrieve total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Programs/:programId',
    describeRoute({
      operationId: 'GetProgram',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
          description: 'Program returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a live tv program.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ programId: z.string().meta({ description: 'Program id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings',
    describeRoute({
      operationId: 'GetRecordings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Live tv recordings returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets live tv recordings.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        isMovie: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for movies.' }),
          )
          .exactOptional(),
        isSeries: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for series.' }),
          )
          .exactOptional(),
        isKids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for kids.' }),
          )
          .exactOptional(),
        isSports: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for sports.' }),
          )
          .exactOptional(),
        isNews: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter for news.' }),
          )
          .exactOptional(),
        isLibraryItem: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter for is library item.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Folders',
    describeRoute({
      operationId: 'GetRecordingFolders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Recording folders returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets recording folders.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Groups',
    describeRoute({
      deprecated: true,
      operationId: 'GetRecordingGroups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Recording groups returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets live tv recording groups.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Groups/:groupId',
    describeRoute({
      deprecated: true,
      operationId: 'GetRecordingGroup',
      responses: {
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get recording group.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ groupId: z.uuid().meta({ description: 'Group id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/Series',
    describeRoute({
      deprecated: true,
      operationId: 'GetRecordingsSeries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Live tv recordings returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets live tv recording series.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user and attach user data.' })
          .exactOptional(),
        groupId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recording group.' })
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
              }),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        status: RecordingStatusSchema.exactOptional(),
        isInProgress: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Optional. Filter by recordings that are in progress, or not.',
              }),
          )
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by recordings belonging to a series timer.' })
          .exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Include image information in output.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional. The max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
          )
          .exactOptional(),
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Optional. Return total record count.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Recordings/:recordingId',
    describeRoute({
      operationId: 'GetRecording',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
          description: 'Recording returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a live tv recording.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Recordings/:recordingId',
    describeRoute({
      operationId: 'DeleteRecording',
      responses: {
        '204': { description: 'Recording deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes a live tv recording.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ recordingId: z.uuid().meta({ description: 'Recording id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers',
    describeRoute({
      operationId: 'GetSeriesTimers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SeriesTimerInfoDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(SeriesTimerInfoDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(SeriesTimerInfoDtoQueryResultSchema),
            },
          },
          description: 'Timers returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets live tv series timers.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        sortBy: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Sort by SortName or Priority.' })
          .exactOptional(),
        sortOrder: SortOrderSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers',
    describeRoute({
      operationId: 'CreateSeriesTimer',
      responses: {
        '204': { description: 'Series timer info created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a live tv series timer.',
      tags: ['LiveTv'],
    }),
    validator('json', SeriesTimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      operationId: 'GetSeriesTimer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(SeriesTimerInfoDtoSchema),
            },
          },
          description: 'Series timer returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Series timer not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a live tv series timer.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      operationId: 'UpdateSeriesTimer',
      responses: {
        '204': { description: 'Series timer updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a live tv series timer.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    validator('json', SeriesTimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/SeriesTimers/:timerId',
    describeRoute({
      operationId: 'CancelSeriesTimer',
      responses: {
        '204': { description: 'Timer cancelled.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Cancels a live tv series timer.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers',
    describeRoute({
      operationId: 'GetTimers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TimerInfoDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(TimerInfoDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(TimerInfoDtoQueryResultSchema),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the live tv timers.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        channelId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by channel id.' })
          .exactOptional(),
        seriesTimerId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by timers belonging to a series timer.' })
          .exactOptional(),
        isActive: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by timers that are active.' }),
          )
          .exactOptional(),
        isScheduled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by timers that are scheduled.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Timers',
    describeRoute({
      operationId: 'CreateTimer',
      responses: {
        '204': { description: 'Timer created.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a live tv timer.',
      tags: ['LiveTv'],
    }),
    validator('json', TimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/Defaults',
    describeRoute({
      operationId: 'GetDefaultTimer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(SeriesTimerInfoDtoSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(SeriesTimerInfoDtoSchema),
            },
          },
          description: 'Default values returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the default values for a new timer.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        programId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. To attach default values based on a program.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      operationId: 'GetTimer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TimerInfoDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(TimerInfoDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(TimerInfoDtoSchema) },
          },
          description: 'Timer returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a timer.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      operationId: 'UpdateTimer',
      responses: {
        '204': { description: 'Timer updated.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Updates a live tv timer.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    validator('json', TimerInfoDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/Timers/:timerId',
    describeRoute({
      operationId: 'CancelTimer',
      responses: {
        '204': { description: 'Timer deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Cancels a live tv timer.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ timerId: z.string().meta({ description: 'Timer id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/TunerHosts',
    describeRoute({
      operationId: 'AddTunerHost',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(TunerHostInfoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(TunerHostInfoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(TunerHostInfoSchema) },
          },
          description: 'Created tuner host returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds a tuner host.',
      tags: ['LiveTv'],
    }),
    validator('json', TunerHostInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LiveTv/TunerHosts',
    describeRoute({
      operationId: 'DeleteTunerHost',
      responses: {
        '204': { description: 'Tuner host deleted.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deletes a tuner host.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().nullable().meta({ description: 'Tuner host id.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/TunerHosts/Types',
    describeRoute({
      operationId: 'GetTunerHostTypes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(NameIdPairSchema)),
            },
          },
          description: 'Tuner host types returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get tuner host types.',
      tags: ['LiveTv'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discover',
    describeRoute({
      operationId: 'DiscoverTuners',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TunerHostInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
          },
          description: 'Tuners returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Discover tuners.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        newDevicesOnly: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/Tuners/Discvover',
    describeRoute({
      operationId: 'DiscvoverTuners',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TunerHostInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(TunerHostInfoSchema)),
            },
          },
          description: 'Tuners returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Discover tuners.',
      tags: ['LiveTv'],
    }),
    validator(
      'query',
      z.object({
        newDevicesOnly: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only discover new tuners.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveTv/Tuners/:tunerId/Reset',
    describeRoute({
      operationId: 'ResetTuner',
      responses: {
        '204': { description: 'Tuner reset.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Resets a tv tuner.',
      tags: ['LiveTv'],
    }),
    validator('param', z.object({ tunerId: z.string().meta({ description: 'Tuner id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
