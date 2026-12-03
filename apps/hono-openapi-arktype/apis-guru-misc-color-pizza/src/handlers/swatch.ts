import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema } from '../components'

export const swatchHandler = new Hono().get(
  '/swatch/',
  describeRoute({
    responses: {
      '200': {
        content: { 'image/svg+xml': { schema: resolver(type('string')) } },
        description: 'OK',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'NOT FOUND',
      },
    },
    summary: 'Generate a color swatch for any color',
  }),
  validator('query', type({ color: 'string', 'name?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
