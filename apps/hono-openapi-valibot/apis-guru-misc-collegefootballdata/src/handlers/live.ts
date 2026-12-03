import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { LivePlayByPlaySchema } from '../components'

export const liveHandler = new Hono().get(
  '/live/plays',
  describeRoute({
    description: 'Get live metrics and PBP',
    operationId: 'getLivePlays',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LivePlayByPlaySchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Live metrics and PBP (Patreon only)',
    tags: ['plays'],
  }),
  validator(
    'query',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
