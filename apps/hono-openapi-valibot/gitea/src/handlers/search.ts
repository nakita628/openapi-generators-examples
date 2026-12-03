import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CodeSearchResultsResponse, ErrorResponse } from '../components'

export const searchHandler = new Hono().get(
  '/search/code',
  describeRoute({
    description:
      'Authentication is required. The default branches are searched with the code indexer. Regular expressions are not supported. The result window is limited to 1000 files (page * limit).',
    operationId: 'codeSearch',
    responses: { '200': CodeSearchResultsResponse, default: ErrorResponse },
    summary: 'Search the code of all repositories',
    tags: ['repository'],
  }),
  validator(
    'query',
    v.object({
      q: v.string(),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
