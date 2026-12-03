import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ConnectionResponseResponse, ListConnectionsResponseResponse } from '../components'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    describeRoute({
      description: 'Returns a list of your connections irrespective of type.',
      operationId: 'listConnections',
      responses: {
        '200': ListConnectionsResponseResponse,
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
      },
      summary: 'List connections',
      tags: ['Connections'],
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
        'filter[outbound_voice_profile_id]': v.optional(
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
  .get(
    '/connections/:id',
    describeRoute({
      description:
        'Retrieves the high-level details of an existing connection. To retrieve specific authentication information, use the endpoint for the specific connection type.',
      operationId: 'retrieveConnection',
      responses: {
        '200': ConnectionResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve a connection',
      tags: ['Connections'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
