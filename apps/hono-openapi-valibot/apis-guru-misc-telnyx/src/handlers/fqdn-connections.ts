import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateFqdnConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
