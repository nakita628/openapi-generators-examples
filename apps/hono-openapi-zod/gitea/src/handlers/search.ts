import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      q: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
