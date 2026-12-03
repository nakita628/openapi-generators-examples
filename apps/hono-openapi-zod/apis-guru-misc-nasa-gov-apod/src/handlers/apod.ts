import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const apodHandler = new Hono().get(
  '/apod',
  describeRoute({
    description: 'Returns the picture of the day',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(z.any())) } },
        description: 'successful operation',
      },
      '400': { description: 'Date must be between Jun 16, 1995 and Mar 28, 2019.' },
    },
    security: [{ api_key: [] }],
    summary: 'Returns images',
    tags: ['request tag'],
  }),
  validator(
    'query',
    z.object({ date: z.string().exactOptional(), hd: z.stringbool().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
