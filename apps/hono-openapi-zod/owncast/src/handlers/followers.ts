import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description: 'The number of items to skip before starting to collect the result set',
        })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'The numbers of items to return' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
