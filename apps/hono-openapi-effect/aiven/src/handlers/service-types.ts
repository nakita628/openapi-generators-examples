import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ListPublicServiceTypesResponseSchema } from '../components'

export const serviceTypesHandler = new Hono().get(
  '/service_types',
  describeRoute({
    summary: 'List publicly available service types',
    tags: ['Service'],
    operationId: 'ListPublicServiceTypes',
    responses: {
      '200': {
        description: 'Response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListPublicServiceTypesResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
