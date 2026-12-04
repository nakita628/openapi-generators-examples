import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericErrorSchema, EmptyResponseResponse } from '../components'

export const decisionsHandler = new Hono().get(
  '/decisions',
  describeRoute({
    description:
      "> This endpoint works with all HTTP Methods (GET, POST, PUT, ...) and matches every path prefixed with /decisions.\n\nThis endpoint mirrors the proxy capability of ORY Oathkeeper's proxy functionality but instead of forwarding the\nrequest to the upstream server, returns 200 (request should be allowed), 401 (unauthorized), or 403 (forbidden)\nstatus codes. This endpoint can be used to integrate with other API Proxies like Ambassador, Kong, Envoy, and many more.",
    operationId: 'decisions',
    responses: {
      '200': EmptyResponseResponse,
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'genericError',
      },
    },
    summary: 'Access Control Decision API',
    tags: ['api'],
  }),
  (c) => { throw new Error('Not implemented') },
)
