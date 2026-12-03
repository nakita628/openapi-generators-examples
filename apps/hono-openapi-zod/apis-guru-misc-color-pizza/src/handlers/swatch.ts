import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema } from '../components'

export const swatchHandler = new Hono().get(
  '/swatch/',
  describeRoute({
    responses: {
      '200': { content: { 'image/svg+xml': { schema: resolver(z.string()) } }, description: 'OK' },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'NOT FOUND',
      },
    },
    summary: 'Generate a color swatch for any color',
  }),
  validator('query', z.object({ color: z.string(), name: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
