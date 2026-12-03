import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      q: 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
