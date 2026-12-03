import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateIpConnectionRequestSchema,
  UpdateIpConnectionRequestSchema,
  IpConnectionResponseResponse,
  ListIpConnectionsResponseResponse,
} from '../components'

export const ipConnectionsHandler = new Hono()
  .get(
    '/ip_connections',
    describeRoute({
      description: 'Returns a list of your IP connections.',
      operationId: 'listIpConnections',
      responses: {
        '200': ListIpConnectionsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List Ip connections',
      tags: ['IP Connections'],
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
        'filter[outbound.outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ip_connections',
    describeRoute({
      description: 'Creates an IP connection.',
      operationId: 'createIpConnection',
      responses: { '201': IpConnectionResponseResponse, '422': { description: 'Bad request' } },
      summary: 'Create an Ip connection',
      tags: ['IP Connections'],
    }),
    validator('json', CreateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ip_connections/:id',
    describeRoute({
      description: 'Retrieves the details of an existing ip connection.',
      operationId: 'retrieveIpConnection',
      responses: {
        '200': IpConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an Ip connection',
      tags: ['IP Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ip_connections/:id',
    describeRoute({
      description: 'Deletes an existing IP connection.',
      operationId: 'deleteIpConnection',
      responses: {
        '200': IpConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete an Ip connection',
      tags: ['IP Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ip_connections/:id',
    describeRoute({
      description: 'Updates settings of an existing IP connection.',
      operationId: 'updateIpConnection',
      responses: {
        '200': IpConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Update an Ip connection',
      tags: ['IP Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UpdateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
