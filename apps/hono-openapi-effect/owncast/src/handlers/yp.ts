import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { YPDetailsSchema, _404Response } from '../components'

export const ypHandler = new Hono().get(
  '/yp',
  describeRoute({
    summary: 'Get the YP protocol data',
    operationId: 'GetYPResponse',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'The current YP protocol configuration',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(YPDetailsSchema)) },
        },
      },
      '404': _404Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
