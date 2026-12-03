import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({ providerId: v.pipe(v.nullable(v.string()), v.description('Provider id.')) }),
      ),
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
      v.object({
        type: v.optional(ChannelTypeSchema),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        isMovie: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for movies.'),
          ),
        ),
        isSeries: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for series.'),
          ),
        ),
        isNews: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for news.'),
          ),
        ),
        isKids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for kids.'),
          ),
        ),
        isSports: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for sports.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        isFavorite: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by channels that are favorites, or not.'),
          ),
        ),
        isLiked: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by channels that are liked, or not.'),
          ),
        ),
        isDisliked: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by channels that are disliked, or not.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTypeSchema),
                ),
              ),
            ),
            v.description('"Optional. The image types to include in the output.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ItemFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include user data.'),
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('Optional. Key to sort by.'),
          ),
        ),
        sortOrder: v.optional(SortOrderSchema),
        enableFavoriteSorting: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Optional. Incorporate favorite and like status into channel sorting.'),
        ),
        addCurrentProgram: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Optional. Adds current program info to each channel.'),
        ),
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
    validator(
      'param',
      v.object({
        channelId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Channel id.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Attach user data.'),
          ),
        }),
      ),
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
      v.object({
        pw: v.optional(v.pipe(v.nullable(v.string()), v.description('Password.'))),
        validateListings: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Validate listings.'),
        ),
        validateLogin: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Validate login.'),
        ),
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
      v.partial(
        v.object({ id: v.pipe(v.nullable(v.string()), v.description('Listing provider id.')) }),
      ),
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
            'application/json': { schema: resolver(v.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(NameIdPairSchema)),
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
      v.partial(
        v.object({
          id: v.pipe(v.nullable(v.string()), v.description('Provider id.')),
          type: v.pipe(v.nullable(v.string()), v.description('Provider type.')),
          location: v.pipe(v.nullable(v.string()), v.description('Location.')),
          country: v.pipe(v.nullable(v.string()), v.description('Country.')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    describeRoute({
      operationId: 'GetSchedulesDirectCountries',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.file()) } },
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
          content: { 'video/*': { schema: resolver(v.file()) } },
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
      v.object({ recordingId: v.pipe(v.string(), v.description('Recording id.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    describeRoute({
      operationId: 'GetLiveStreamFile',
      responses: {
        '200': {
          content: { 'video/*': { schema: resolver(v.file()) } },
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
      v.object({
        streamId: v.pipe(v.string(), v.description('Stream id.')),
        container: v.pipe(v.string(), v.description('Container type.')),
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
      v.object({
        channelIds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                ),
              ),
            ),
            v.description('The channels to return guide information for.'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user id.'),
          ),
        ),
        minStartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum premiere start date.'),
          ),
        ),
        hasAired: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by programs that have completed airing, or not.'),
          ),
        ),
        isAiring: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by programs that are currently airing, or not.'),
          ),
        ),
        maxStartDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The maximum premiere start date.'),
          ),
        ),
        minEndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The minimum premiere end date.'),
          ),
        ),
        maxEndDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Optional. The maximum premiere end date.'),
          ),
        ),
        isMovie: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for movies.'),
          ),
        ),
        isSeries: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for series.'),
          ),
        ),
        isNews: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for news.'),
          ),
        ),
        isKids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for kids.'),
          ),
        ),
        isSports: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for sports.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional. Specify one or more sort orders, comma delimited. Options: Name, StartDate.',
            ),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Sort Order - Ascending,Descending.')),
        ),
        genres: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('The genres to return guide information for.'),
          ),
        ),
        genreIds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                ),
              ),
            ),
            v.description('The genre ids to return guide information for.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTypeSchema),
                ),
              ),
            ),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include user data.'),
          ),
        ),
        seriesTimerId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by series timer id.')),
        ),
        librarySeriesId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by library series id.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ItemFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Retrieve total record count.'),
        ),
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
      v.object({
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. filter by user id.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        isAiring: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by programs that are currently airing, or not.'),
          ),
        ),
        hasAired: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by programs that have completed airing, or not.'),
          ),
        ),
        isSeries: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for series.'),
          ),
        ),
        isMovie: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for movies.'),
          ),
        ),
        isNews: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for news.'),
          ),
        ),
        isKids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for kids.'),
          ),
        ),
        isSports: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for sports.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTypeSchema),
                ),
              ),
            ),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        genreIds: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                  ),
                ),
              ),
            ),
            v.description('The genres to return guide information for.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ItemFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. include user data.'),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Retrieve total record count.'),
        ),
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
    validator('param', v.object({ programId: v.pipe(v.string(), v.description('Program id.')) })),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Attach user data.'),
          ),
        }),
      ),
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
      v.object({
        channelId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        status: v.optional(RecordingStatusSchema),
        isInProgress: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by recordings that are in progress, or not.'),
          ),
        ),
        seriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by recordings belonging to a series timer.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTypeSchema),
                ),
              ),
            ),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ItemFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include user data.'),
          ),
        ),
        isMovie: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for movies.'),
          ),
        ),
        isSeries: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for series.'),
          ),
        ),
        isKids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for kids.'),
          ),
        ),
        isSports: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for sports.'),
          ),
        ),
        isNews: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for news.'),
          ),
        ),
        isLibraryItem: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter for is library item.'),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Optional. Return total record count.'),
        ),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Group id.'),
        ),
      }),
    ),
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
      v.object({
        channelId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by channel id.')),
        ),
        userId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Filter by user and attach user data.'),
          ),
        ),
        groupId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional. Filter by recording group.')),
        ),
        startIndex: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The maximum number of records to return.'),
          ),
        ),
        status: v.optional(RecordingStatusSchema),
        isInProgress: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by recordings that are in progress, or not.'),
          ),
        ),
        seriesTimerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by recordings belonging to a series timer.'),
          ),
        ),
        enableImages: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include image information in output.'),
          ),
        ),
        imageTypeLimit: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
              ),
            ),
            v.description('Optional. The max number of images to return, per image type.'),
          ),
        ),
        enableImageTypes: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ImageTypeSchema),
                ),
              ),
            ),
            v.description('Optional. The image types to include in the output.'),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ItemFieldsSchema),
                ),
              ),
            ),
            v.description(
              'Optional. Specify additional fields of information to return in the output.',
            ),
          ),
        ),
        enableUserData: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Include user data.'),
          ),
        ),
        enableTotalRecordCount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Optional. Return total record count.'),
        ),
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
    validator(
      'param',
      v.object({
        recordingId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Recording id.'),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Optional. Attach user data.'),
          ),
        }),
      ),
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
    validator(
      'param',
      v.object({
        recordingId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Recording id.'),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          sortBy: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Sort by SortName or Priority.'),
          ),
          sortOrder: SortOrderSchema,
        }),
      ),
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
    validator('param', v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) })),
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
    validator('param', v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) })),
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
    validator('param', v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) })),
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
      v.partial(
        v.object({
          channelId: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by channel id.'),
          ),
          seriesTimerId: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. Filter by timers belonging to a series timer.'),
          ),
          isActive: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by timers that are active.'),
          ),
          isScheduled: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional. Filter by timers that are scheduled.'),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          programId: v.pipe(
            v.nullable(v.string()),
            v.description('Optional. To attach default values based on a program.'),
          ),
        }),
      ),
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
    validator('param', v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) })),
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
    validator('param', v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) })),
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
    validator('param', v.object({ timerId: v.pipe(v.string(), v.description('Timer id.')) })),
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
      v.partial(v.object({ id: v.pipe(v.nullable(v.string()), v.description('Tuner host id.')) })),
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
            'application/json': { schema: resolver(v.array(NameIdPairSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(NameIdPairSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(NameIdPairSchema)),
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
            'application/json': { schema: resolver(v.array(TunerHostInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(TunerHostInfoSchema)),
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
      v.object({
        newDevicesOnly: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Only discover new tuners.'),
        ),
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
            'application/json': { schema: resolver(v.array(TunerHostInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(v.array(TunerHostInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(v.array(TunerHostInfoSchema)),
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
      v.object({
        newDevicesOnly: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Only discover new tuners.'),
        ),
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
    validator('param', v.object({ tunerId: v.pipe(v.string(), v.description('Tuner id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
