import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CacheImageResponseSchema, ErrorSchema } from '../components'

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  describeRoute({
    description: 'Fetch the cached car image',
    operationId: 'getCachedImage',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CacheImageResponseSchema)),
          },
        },
        description: 'Cached image of the car',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Fetch cached image',
    tags: ['Car Cached Image'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ listingID: Schema.String, imageID: Schema.String })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
