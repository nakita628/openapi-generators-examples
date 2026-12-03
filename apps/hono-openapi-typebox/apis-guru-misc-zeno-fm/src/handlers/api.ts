import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(PodcastCategorySchema))) },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(CountrySchema))) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file_logo: Type.String(),
          podcast: Type.Object(
            {
              author: Type.Optional(Type.String()),
              block: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              categories: Type.Array(Type.String(), { uniqueItems: true }),
              copyright: Type.Optional(Type.String()),
              country: Type.Optional(Type.String()),
              description: Type.String(),
              explicit: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              image: Type.Optional(Type.String()),
              key: Type.Optional(Type.String()),
              keywords: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
              language: Type.String(),
              link: Type.Optional(Type.String()),
              ownerEmail: Type.Optional(Type.String()),
              ownerName: Type.Optional(Type.String()),
              showType: Type.Optional(Type.String()),
              subtitle: Type.Optional(Type.String()),
              summary: Type.String(),
              title: Type.String(),
            },
            { description: 'Podcast model' },
          ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(LanguageSchema))) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastSearchResultsSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('json', toStandardSchemaV1(PodcastSearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Get podcast',
      operationId: 'getPodcast',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ podcastKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    describeRoute({
      description: 'Update podcast',
      operationId: 'updatePodcast',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ podcastKey: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file_logo: Type.Optional(Type.String()),
          podcast: Type.Object(
            {
              author: Type.Optional(Type.String()),
              block: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              categories: Type.Array(Type.String(), { uniqueItems: true }),
              copyright: Type.Optional(Type.String()),
              country: Type.Optional(Type.String()),
              description: Type.String(),
              explicit: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              image: Type.Optional(Type.String()),
              key: Type.Optional(Type.String()),
              keywords: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
              language: Type.String(),
              link: Type.Optional(Type.String()),
              ownerEmail: Type.Optional(Type.String()),
              ownerName: Type.Optional(Type.String()),
              showType: Type.Optional(Type.String()),
              subtitle: Type.Optional(Type.String()),
              summary: Type.String(),
              title: Type.String(),
            },
            { description: 'Podcast model' },
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ podcastKey: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    describeRoute({
      description: 'Get podcast episodes',
      operationId: 'getPodcastEpisodes',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastEpisodeListSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ podcastKey: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(Type.String({ default: '10' })),
          offset: Type.Optional(Type.String({ default: '0' })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastEpisodeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ podcastKey: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          episode: Type.Object(
            {
              author: Type.Optional(Type.String()),
              block: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              description: Type.String(),
              duration: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              episode: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              episodeType: Type.Optional(Type.String()),
              explicit: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              fileUrl: Type.Optional(Type.String()),
              image: Type.Optional(Type.String()),
              key: Type.Optional(Type.String()),
              link: Type.Optional(Type.String()),
              publishDate: Type.String({ format: 'date-time' }),
              season: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              size: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              subtitle: Type.Optional(Type.String()),
              summary: Type.String(),
              tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
              title: Type.String(),
            },
            { description: 'PodcastEpisode model' },
          ),
          file_logo: Type.String(),
          file_media: Type.String(),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastEpisodeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ podcastKey: Type.String(), episodeKey: Type.String() })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PodcastEpisodeSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ podcastKey: Type.String(), episodeKey: Type.String() })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          episode: Type.Object(
            {
              author: Type.Optional(Type.String()),
              block: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              description: Type.String(),
              duration: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              episode: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              episodeType: Type.Optional(Type.String()),
              explicit: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              fileUrl: Type.Optional(Type.String()),
              image: Type.Optional(Type.String()),
              key: Type.Optional(Type.String()),
              link: Type.Optional(Type.String()),
              publishDate: Type.String({ format: 'date-time' }),
              season: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              size: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              subtitle: Type.Optional(Type.String()),
              summary: Type.String(),
              tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
              title: Type.String(),
            },
            { description: 'PodcastEpisode model' },
          ),
          file_logo: Type.Optional(Type.String()),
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
      toStandardSchemaV1(Type.Object({ podcastKey: Type.String(), episodeKey: Type.String() })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(CountrySchema))) } },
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
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(StationGenreSchema))) },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(LanguageSchema))) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(StationListSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ default: '1' })),
          hitsPerPage: Type.Optional(Type.String({ default: '10' })),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(StationSearchResultsSchema)) } },
          description: 'OK',
        },
      },
      tags: ['API-v2'],
    }),
    validator('json', toStandardSchemaV1(StationSearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
