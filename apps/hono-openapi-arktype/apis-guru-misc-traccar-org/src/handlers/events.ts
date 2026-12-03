import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
