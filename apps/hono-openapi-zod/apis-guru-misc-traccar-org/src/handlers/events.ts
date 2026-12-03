import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EventSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events/:id',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EventSchema) } },
        description: 'OK',
      },
    },
    tags: ['Events'],
  }),
  validator(
    'param',
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
