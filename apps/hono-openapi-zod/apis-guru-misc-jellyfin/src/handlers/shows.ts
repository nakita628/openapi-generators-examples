import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ProblemDetailsSchema,
} from '../components'

export const showsHandler = new Hono()
  .get(
    '/Shows/NextUp',
    describeRoute({
      operationId: 'GetNextUp',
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
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of next up episodes.',
      tags: ['TvShows'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id of the user to get the next up episodes for.' })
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
        seriesId: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Filter by series id.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        enableImges: z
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
        enableTotalRecordCount: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to enable the total records count. Defaults to true.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/Upcoming',
    describeRoute({
      operationId: 'GetUpcomingEpisodes',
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
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets a list of upcoming episodes.',
      tags: ['TvShows'],
    }),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'The user id of the user to get the upcoming episodes for.' })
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
        parentId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
          })
          .exactOptional(),
        enableImges: z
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/:itemId/Similar',
    describeRoute({
      operationId: 'GetSimilarShows',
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
          description: 'Similar items returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets similar items.',
      tags: ['Library'],
    }),
    validator('param', z.object({ itemId: z.uuid().meta({ description: 'The item id.' }) })),
    validator(
      'query',
      z.object({
        excludeArtistIds: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.uuid()),
              )
              .nullable()
              .meta({ description: 'Exclude artist ids.' }),
          )
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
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
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/:seriesId/Episodes',
    describeRoute({
      operationId: 'GetEpisodes',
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
          description: 'Success',
        },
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
      summary: 'Gets episodes for a tv season.',
      tags: ['TvShows'],
    }),
    validator('param', z.object({ seriesId: z.uuid().meta({ description: 'The series id.' }) })),
    validator(
      'query',
      z.object({
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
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
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional filter by season number.' }),
          )
          .exactOptional(),
        seasonId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by season id.' })
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
          .exactOptional(),
        startItemId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Skip through the list until a given item is found.' })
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
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional, include image information in output.' }),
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
                description: 'Optional, the max number of images to return, per image type.',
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
        sortBy: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Shows/:seriesId/Seasons',
    describeRoute({
      operationId: 'GetSeasons',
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
          description: 'Success',
        },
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
      summary: 'Gets seasons for a tv series.',
      tags: ['TvShows'],
    }),
    validator('param', z.object({ seriesId: z.uuid().meta({ description: 'The series id.' }) })),
    validator(
      'query',
      z.object({
        userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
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
                  'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
              }),
          )
          .exactOptional(),
        isSpecialSeason: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Filter by special season.' }),
          )
          .exactOptional(),
        isMissing: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional. Filter by items that are missing episodes or not.' }),
          )
          .exactOptional(),
        adjacentTo: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Return items that are siblings of a supplied item.' })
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
