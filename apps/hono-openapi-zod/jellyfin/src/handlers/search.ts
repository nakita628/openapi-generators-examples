import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BaseItemKindSchema, MediaTypeSchema, SearchHintResultSchema } from '../components'

export const searchHandler = new Hono().get(
  '/Search/Hints',
  describeRoute({
    tags: ['Search'],
    summary: 'Gets the search hint result.',
    operationId: 'GetSearchHints',
    responses: {
      '200': {
        description: 'Search hint returned.',
        content: {
          'application/json': { schema: resolver(SearchHintResultSchema) },
          'application/json; profile="CamelCase"': { schema: resolver(SearchHintResultSchema) },
          'application/json; profile="PascalCase"': { schema: resolver(SearchHintResultSchema) },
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
    security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
  }),
  validator(
    'query',
    z.object({
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      searchTerm: z.string(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      parentId: z.uuid().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      includePeople: z.stringbool().default(true).exactOptional(),
      includeMedia: z.stringbool().default(true).exactOptional(),
      includeGenres: z.stringbool().default(true).exactOptional(),
      includeStudios: z.stringbool().default(true).exactOptional(),
      includeArtists: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
