import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[connection_name][contains]': z.string().exactOptional(),
        'filter[outbound.outbound_voice_profile_id]': z
          .string()
          .meta({ examples: ['1293384261075731499'] })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'connection_name', 'active'])
          .default('created_at')
          .meta({ examples: ['connection_name'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', UpdateIpConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
