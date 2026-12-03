import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { NetlicensingSchema } from '../components'

export const utilityHandler = new Hono()
  .get(
    '/utility/licenseTypes',
    describeRoute({
      description: 'Return a list of all License Types supported by the service',
      operationId: 'licenseTypes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List License Types',
      tags: ['Utility'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/utility/licensingModels',
    describeRoute({
      description: 'Return a list of all licensing models supported by the service',
      operationId: 'licensingModels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Licensing Models',
      tags: ['Utility'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
