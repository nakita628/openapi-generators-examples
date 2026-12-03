import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
