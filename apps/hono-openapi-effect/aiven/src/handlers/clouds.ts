import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ListCloudsResponseSchema } from '../components'

export const cloudsHandler = new Hono().get(
  '/clouds',
  describeRoute({
    summary: 'List cloud platforms',
    tags: ['Cloud_platforms'],
    operationId: 'ListClouds',
    description: '<p>Returns a list of available cloud platforms.</p>',
    responses: {
      '200': {
        description: 'Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListCloudsResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
