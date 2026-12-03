import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { BadrequestResponse, UnauthorizedResponse } from '../components'

export const environmentHandler = new Hono().get(
  '/environment/',
  describeRoute({
    description: 'pass rendering metadata to the client-side scripts',
    operationId: 'get_environment',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'Success',
      },
      '400': BadrequestResponse,
      '401': UnauthorizedResponse,
    },
    summary: 'Environment: Get',
  }),
  (c) => { throw new Error('Not implemented') },
)
