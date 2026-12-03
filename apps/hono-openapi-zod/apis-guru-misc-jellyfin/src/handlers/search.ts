import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SearchHintResultSchema } from '../components'

export const searchHandler = new Hono().get(
  '/Search/Hints',
  describeRoute({
    operationId: 'Get',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(SearchHintResultSchema) },
          'application/json; profile="CamelCase"': { schema: resolver(SearchHintResultSchema) },
          'application/json; profile="PascalCase"': { schema: resolver(SearchHintResultSchema) },
        },
        description: 'Search hint returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Gets the search hint result.',
    tags: ['Search'],
  }),
  validator(
    'query',
    z.object({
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
      userId: z
        .uuid()
        .nullable()
        .meta({
          description:
            "Optional. Supply a user id to search within a user's library or omit to search all.",
        })
        .exactOptional(),
      searchTerm: z.string().meta({ description: 'The search term to filter on.' }),
      includeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
            }),
        )
        .exactOptional(),
      parentId: z
        .uuid()
        .nullable()
        .meta({ description: 'If specified, only children of the parent are returned.' })
        .exactOptional(),
      isMovie: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional filter for movies.' }),
        )
        .exactOptional(),
      isSeries: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional filter for series.' }),
        )
        .exactOptional(),
      isNews: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional filter for news.' }),
        )
        .exactOptional(),
      isKids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional filter for kids.' }),
        )
        .exactOptional(),
      isSports: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional filter for sports.' }),
        )
        .exactOptional(),
      includePeople: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional filter whether to include people.' })
        .exactOptional(),
      includeMedia: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional filter whether to include media.' })
        .exactOptional(),
      includeGenres: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional filter whether to include genres.' })
        .exactOptional(),
      includeStudios: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional filter whether to include studios.' })
        .exactOptional(),
      includeArtists: z
        .stringbool()
        .default(true)
        .meta({ description: 'Optional filter whether to include artists.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
