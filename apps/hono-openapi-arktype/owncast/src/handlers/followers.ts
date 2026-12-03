import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PaginatedFollowersSchema, _400Response } from '../components'

export const followersHandler = new Hono().get(
  '/followers',
  describeRoute({
    summary: 'Gets the list of followers',
    operationId: 'GetFollowers',
    tags: ['Internal', 'Social'],
    responses: {
      '200': {
        description: 'Paginated follower count',
        content: { 'application/json': { schema: resolver(PaginatedFollowersSchema) } },
      },
      '400': _400Response,
    },
  }),
  validator(
    'query',
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The number of items to skip before starting to collect the result set'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The numbers of items to return'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
