import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
