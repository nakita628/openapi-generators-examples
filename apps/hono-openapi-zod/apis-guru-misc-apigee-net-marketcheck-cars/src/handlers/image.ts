import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CacheImageResponseSchema, ErrorSchema } from '../components'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  describeRoute({
    description: 'Fetch the cached car image',
    operationId: 'getCachedImage',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CacheImageResponseSchema) } },
        description: 'Cached image of the car',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'Fetch cached image',
    tags: ['Car Cached Image'],
  }),
  validator('param', z.object({ listingID: z.string(), imageID: z.string() })),
  validator('query', z.object({ api_key: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
