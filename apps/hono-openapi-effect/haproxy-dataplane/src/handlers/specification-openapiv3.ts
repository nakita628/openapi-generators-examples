import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { DefaultErrorResponse } from '../components'

export const specificationOpenapiv3Handler = new Hono().get(
  '/specification_openapiv3',
  describeRoute({
    description: 'Return Data Plane API OpenAPI v3 specification',
    operationId: 'getOpenapiv3Specification',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Data Plane API v3 Specification',
    tags: ['SpecificationOpenapiv3'],
  }),
  (c) => { throw new Error('Not implemented') },
)
