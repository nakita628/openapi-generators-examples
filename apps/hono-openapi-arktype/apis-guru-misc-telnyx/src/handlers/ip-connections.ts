import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        'filter[outbound.outbound_voice_profile_id]?': 'string',
        'sort?': "'created_at' | 'connection_name' | 'active'",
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator('json', UpdateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
