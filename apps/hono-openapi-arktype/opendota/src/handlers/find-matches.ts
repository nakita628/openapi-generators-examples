import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const findMatchesHandler = new Hono().get(
  '/findMatches',
  describeRoute({
    operationId: 'get_find_matches',
    summary: 'GET /',
    description: 'Finds recent matches by heroes played',
    tags: ['findMatches'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': { schema: resolver(type(type({})).array()) },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      'teamA?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'teamB?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
