import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        offset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The number of items to skip before starting to collect the result set'),
        ),
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The numbers of items to return'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
