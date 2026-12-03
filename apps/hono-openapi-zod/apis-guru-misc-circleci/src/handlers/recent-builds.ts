import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BuildsSchema } from '../components'

export const recentBuildsHandler = new Hono().get(
  '/recent-builds',
  describeRoute({
    description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BuildsSchema) } },
        description: 'Build summary for each of the last 30 recent builds',
      },
    },
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(30)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
