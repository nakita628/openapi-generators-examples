import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BinaryFileSchema, ErrorResponse } from '../components'

export const thumbnailsHandler = new Hono().get(
  '/thumbnails/satellite/:area',
  describeRoute({
    description:
      'Returns a thumbnail image for a satellite region. Image services in API are deprecated.',
    operationId: 'satellite_thumbnails',
    responses: {
      '200': {
        description: 'An image file',
        headers: {
          'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
          'X-Request-Id': { $ref: '#/components/headers/RequestId' },
          'X-Server-Id': { $ref: '#/components/headers/ServerId' },
        },
        content: { 'image/jpeg': { schema: resolver(BinaryFileSchema) } },
      },
      default: ErrorResponse,
    },
    deprecated: true,
  }),
  validator('param', v.object({ area: v.picklist(['a', 'e', 'g', 'h', 'p', 's', 'w']) })),
  (c) => { throw new Error('Not implemented') },
)
