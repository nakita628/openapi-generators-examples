import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema } from '../components'

export const swatchHandler = new Hono().get(
  '/swatch/',
  describeRoute({
    responses: {
      '200': { content: { 'image/svg+xml': { schema: resolver(v.string()) } }, description: 'OK' },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'NOT FOUND',
      },
    },
    summary: 'Generate a color swatch for any color',
  }),
  validator('query', v.object({ color: v.string(), name: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
