import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CountrySchema,
  LanguageSchema,
  PodcastSchema,
  PodcastCategorySchema,
  PodcastEpisodeSchema,
  PodcastEpisodeListSchema,
  PodcastSearchParamsSchema,
  PodcastSearchResultsSchema,
  StationGenreSchema,
  StationListSchema,
  StationSearchParamsSchema,
  StationSearchResultsSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v2/podcasts/categories',
    describeRoute({
      description:
        'Get the list of Categories that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastCategories',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PodcastCategorySchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/countries',
    describeRoute({
      description:
        'Get the list of Countries that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastCountries',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CountrySchema))) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/create',
    describeRoute({
      description: 'Create podcast',
      operationId: 'createPodcast',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_logo: Schema.instanceOf(File),
          podcast: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            categories: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
            copyright: Schema.optionalKey(Schema.String),
            country: Schema.optionalKey(Schema.String),
            description: Schema.String,
            explicit: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            keywords: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            language: Schema.String,
            link: Schema.optionalKey(Schema.String),
            ownerEmail: Schema.optionalKey(Schema.String),
            ownerName: Schema.optionalKey(Schema.String),
            showType: Schema.optionalKey(Schema.String),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
            title: Schema.String,
          }).annotate({ description: 'Podcast model' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/languages',
    describeRoute({
      description:
        'Get the list of Languages that can be used to filter podcasts in the search podcasts request',
      operationId: 'getPodcastLanguages',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LanguageSchema))) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/search',
    describeRoute({
      description: 'Search podcasts',
      operationId: 'searchPodcasts',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastSearchResultsSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('json', Schema.toStandardSchemaV1(PodcastSearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Get podcast',
      operationId: 'getPodcast',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Update podcast',
      operationId: 'updatePodcast',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_logo: Schema.optionalKey(Schema.instanceOf(File)),
          podcast: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            categories: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
            ),
            copyright: Schema.optionalKey(Schema.String),
            country: Schema.optionalKey(Schema.String),
            description: Schema.String,
            explicit: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            keywords: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            language: Schema.String,
            link: Schema.optionalKey(Schema.String),
            ownerEmail: Schema.optionalKey(Schema.String),
            ownerName: Schema.optionalKey(Schema.String),
            showType: Schema.optionalKey(Schema.String),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
            title: Schema.String,
          }).annotate({ description: 'Podcast model' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Delete podcast',
      operationId: 'deletePodcast',
      responses: { '200': { description: 'OK' } },
      tags: ['API-v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    describeRoute({
      description: 'Get podcast episodes',
      operationId: 'getPodcastEpisodes',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastEpisodeListSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
          offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/:podcastKey/episodes/create',
    describeRoute({
      description: 'Create podcast episode',
      operationId: 'createPodcastEpisode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastEpisodeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ podcastKey: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            description: Schema.String,
            duration: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episode: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episodeType: Schema.optionalKey(Schema.String),
            explicit: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            fileUrl: Schema.optionalKey(Schema.String),
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            link: Schema.optionalKey(Schema.String),
            publishDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            season: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            size: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
            tags: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            title: Schema.String,
          }).annotate({ description: 'PodcastEpisode model' }),
          file_logo: Schema.instanceOf(File),
          file_media: Schema.instanceOf(File),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    describeRoute({
      description: 'Get podcast episode',
      operationId: 'getPodcastEpisode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastEpisodeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    describeRoute({
      description: 'Update podcast episode',
      operationId: 'updatePodcastEpisode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PodcastEpisodeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          episode: Schema.Struct({
            author: Schema.optionalKey(Schema.String),
            block: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            description: Schema.String,
            duration: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episode: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            episodeType: Schema.optionalKey(Schema.String),
            explicit: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
            fileUrl: Schema.optionalKey(Schema.String),
            image: Schema.optionalKey(Schema.String),
            key: Schema.optionalKey(Schema.String),
            link: Schema.optionalKey(Schema.String),
            publishDate: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            season: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            size: Schema.optionalKey(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
            subtitle: Schema.optionalKey(Schema.String),
            summary: Schema.String,
            tags: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isUnique())),
              ),
            ),
            title: Schema.String,
          }).annotate({ description: 'PodcastEpisode model' }),
          file_logo: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    describeRoute({
      description: 'Delete podcast episode',
      operationId: 'deletePodcast_1',
      responses: { '200': { description: 'OK' } },
      tags: ['API-v2'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ podcastKey: Schema.String, episodeKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/countries',
    describeRoute({
      description:
        'Get the list of Countries that can be used to filter stations in the search stations request',
      operationId: 'getStationCountries',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CountrySchema))) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/genres',
    describeRoute({
      description:
        'Get the list of Genres that can be used to filter stations in the search stations request',
      operationId: 'getStationGenres',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StationGenreSchema))),
            },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/languages',
    describeRoute({
      description:
        'Get the list of Languages that can be used to filter stations in the search stations request',
      operationId: 'getStationLanguages',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LanguageSchema))) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/stations/list',
    describeRoute({
      description: 'List stations',
      operationId: 'getPartnerAggregatorStations',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(StationListSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1'))),
          hitsPerPage: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('10'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/stations/search',
    describeRoute({
      description: 'Search stations',
      operationId: 'searchStations',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(StationSearchResultsSchema)) },
          },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('json', Schema.toStandardSchemaV1(StationSearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
