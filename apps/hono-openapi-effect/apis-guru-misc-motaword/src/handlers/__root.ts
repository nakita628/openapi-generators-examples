import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'The root endpoint will provide you with an OpenAPI definition of MotaWord API.\n',
    operationId: 'getEndpoints',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'YAML representation of our OpenAPI definition.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Authentication error',
      },
    },
    security: [],
    summary: 'Available endpoints',
    tags: ['Static'],
  }),
  (c) => { throw new Error('Not implemented') },
)
