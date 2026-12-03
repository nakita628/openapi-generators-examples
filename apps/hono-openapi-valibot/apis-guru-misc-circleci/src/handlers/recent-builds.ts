import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(100),
          ),
          '30',
        ),
        v.metadata({ default: 30 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
