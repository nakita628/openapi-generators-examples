import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssetResponseDtoSchema,
  AssetTypeEnumSchema,
  AssetVisibilitySchema,
  MetadataSearchDtoSchema,
  PersonResponseDtoSchema,
  PlacesResponseDtoSchema,
  RandomSearchDtoSchema,
  SearchExploreResponseDtoSchema,
  SearchResponseDtoSchema,
  SearchStatisticsResponseDtoSchema,
  SearchSuggestionTypeSchema,
  SmartSearchDtoSchema,
  StatisticsSearchDtoSchema,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/cities',
    describeRoute({
      description:
        'Retrieve a list of assets with each asset belonging to a different city. This endpoint is used on the places pages to show a single thumbnail for each city the user has assets in.',
      operationId: 'getAssetsByCity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssetResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve assets by city',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/explore',
    describeRoute({
      description: 'Retrieve data for the explore section, such as popular people and places.',
      operationId: 'getExploreData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(SearchExploreResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve explore data',
      tags: ['Search'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/large-assets',
    describeRoute({
      deprecated: true,
      description: 'Search for assets that are considered large based on specified criteria.',
      operationId: 'searchLargeAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssetResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search large assets',
      tags: ['Search', 'Deprecated'],
    }),
    validator(
      'query',
      z.object({
        albumIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .uuid()
                .regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
            ),
          )
          .exactOptional(),
        city: z.string().nullable().exactOptional(),
        country: z.string().nullable().exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        isEncoded: z.stringbool().exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        isMotion: z.stringbool().exactOptional(),
        isNotInAlbum: z.stringbool().exactOptional(),
        isOffline: z.stringbool().exactOptional(),
        lensModel: z.string().nullable().exactOptional(),
        libraryId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .nullable()
          .exactOptional(),
        make: z.string().nullable().exactOptional(),
        minFileSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9007199254740991),
          )
          .exactOptional(),
        model: z.string().nullable().exactOptional(),
        ocr: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .uuid()
                .regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                ),
            ),
          )
          .exactOptional(),
        rating: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(5),
              )
              .nullable(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(250)
          .exactOptional(),
        state: z.string().nullable().exactOptional(),
        tagIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z
                    .uuid()
                    .regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
                    ),
                ),
              )
              .nullable(),
          )
          .exactOptional(),
        takenAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        takenBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        trashedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        trashedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        type: AssetTypeEnumSchema.exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .meta({ examples: ['2024-01-01T00:00:00.000Z'] })
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withDeleted: z.stringbool().exactOptional(),
        withExif: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/metadata',
    describeRoute({
      description: 'Search for assets based on various metadata criteria.',
      operationId: 'searchAssets',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search assets by metadata',
      tags: ['Search'],
    }),
    validator(
      'query',
      z.object({ key: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    validator('json', MetadataSearchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/person',
    describeRoute({
      description: 'Search for people by name.',
      operationId: 'searchPerson',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PersonResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search people',
      tags: ['Search'],
    }),
    validator('query', z.object({ name: z.string(), withHidden: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/places',
    describeRoute({
      description: 'Search for places by name.',
      operationId: 'searchPlaces',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PlacesResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search places',
      tags: ['Search'],
    }),
    validator('query', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/random',
    describeRoute({
      description: 'Retrieve a random selection of assets based on the provided criteria.',
      operationId: 'searchRandom',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AssetResponseDtoSchema)) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search random assets',
      tags: ['Search'],
    }),
    validator('json', RandomSearchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/smart',
    describeRoute({
      description:
        'Perform a smart search for assets by using machine learning vectors to determine relevance.',
      operationId: 'searchSmart',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Smart asset search',
      tags: ['Search'],
    }),
    validator('json', SmartSearchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/statistics',
    describeRoute({
      description:
        'Retrieve statistical data about assets based on search criteria, such as the total matching count.',
      operationId: 'searchAssetStatistics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchStatisticsResponseDtoSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Search asset statistics',
      tags: ['Search'],
    }),
    validator('json', StatisticsSearchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/suggestions',
    describeRoute({
      description:
        'Retrieve search suggestions based on partial input. This endpoint is used for typeahead search features.',
      operationId: 'getSearchSuggestions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve search suggestions',
      tags: ['Search'],
    }),
    validator(
      'query',
      z.object({
        country: z.string().exactOptional(),
        includeNull: z.stringbool().exactOptional(),
        lensModel: z.string().exactOptional(),
        make: z.string().exactOptional(),
        model: z.string().exactOptional(),
        state: z.string().exactOptional(),
        type: SearchSuggestionTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
