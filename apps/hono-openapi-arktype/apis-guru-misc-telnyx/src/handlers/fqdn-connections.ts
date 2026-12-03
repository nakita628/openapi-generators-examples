import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateFqdnConnectionRequestSchema,
  UpdateFqdnConnectionRequestSchema,
  FqdnConnectionResponseResponse,
  ListFqdnConnectionsResponseResponse,
} from '../components'

export const fqdnConnectionsHandler = new Hono()
  .get(
    '/fqdn_connections',
    describeRoute({
      description: 'Returns a list of your FQDN connections.',
      operationId: 'listFqdnConnections',
      responses: {
        '200': ListFqdnConnectionsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List FQDN connections',
      tags: ['FQDN Connections'],
    }),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[connection_name][contains]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fqdn_connections',
    describeRoute({
      description: 'Creates a FQDN connection.',
      operationId: 'createFqdnConnection',
      responses: { '201': FqdnConnectionResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Create an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('json', CreateFqdnConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fqdn_connections/:id',
    describeRoute({
      description: 'Retrieves the details of an existing FQDN connection.',
      operationId: 'retrieveFqdnConnection',
      responses: {
        '200': FqdnConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fqdn_connections/:id',
    describeRoute({
      description: 'Deletes an FQDN connection.',
      operationId: 'deleteFqdnConnection',
      responses: {
        '200': FqdnConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fqdn_connections/:id',
    describeRoute({
      description: 'Updates settings of an existing FQDN connection.',
      operationId: 'updateFqdnConnection',
      responses: {
        '200': FqdnConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update an FQDN connection',
      tags: ['FQDN Connections'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateFqdnConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
