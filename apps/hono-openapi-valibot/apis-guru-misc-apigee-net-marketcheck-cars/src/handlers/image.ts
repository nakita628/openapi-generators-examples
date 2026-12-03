import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ listingID: v.string(), imageID: v.string() })),
  validator('query', v.partial(v.object({ api_key: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
