import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const historyHandler = new Hono()
  .get(
    '/history',
    describeRoute({
      summary: 'Get activity graph data',
      tags: ['Metrics'],
      operationId: 'get_activity_metrics',
      description:
        'Request data needed to generate the total queries over time graph. The sum of the values in the individual data arrays may be smaller than the total number of queries for the corresponding timestamp. The remaining queries are queries that do not fit into the shown categories (e.g. database busy, unknown status queries, etc.).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'history?': type(
                      type({
                        'timestamp?': type('number').describe('Timestamp'),
                        'total?': type('number.integer').describe('Total number of queries'),
                        'cached?': type('number.integer').describe('Number of cached queries'),
                        'blocked?': type('number.integer').describe('Number of blocked queries'),
                        'forwarded?': type('number.integer').describe(
                          'Number of forwarded queries',
                        ),
                      }),
                    )
                      .array()
                      .describe('Data array'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/clients',
    describeRoute({
      summary: 'Get per-client activity graph data',
      tags: ['Metrics'],
      operationId: 'get_client_metrics',
      description:
        'Request data needed to generate the \\"Client activity over last 24 hours\\" graph.\nThis endpoint returns the top N clients, sorted by total number of queries within 24 hours. If N is set to 0, all clients will be returned.\nThe client name is only available if the client\'s IP address can be resolved to a hostname.\n\nThe last client returned is a special client that contains the total number of queries that were not sent by any of the other shown clients , i.e. queries that were sent by clients that are not in the top N. This client is always present, even if it has 0 queries and can be identified by the special name "other clients" (mind the space in the hostname) and the IP address "0.0.0.0".\n\nNote that, due to privacy settings, the returned data may also be empty.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'clients?': type({
                      '[string]': type({
                        'name?': type('string | null').describe('Client name'),
                        'total?': type('number.integer').describe('Total number of queries'),
                      }),
                    }).describe('Data corresponding to the individual clients'),
                    'history?': type(
                      type({
                        'timestamp?': type('number').describe('Timestamp'),
                        'data?': type({
                          '[string]': type('number.integer').describe(
                            'Number of queries for the corresponding client',
                          ),
                        }).describe('Data corresponding to the individual clients'),
                      }),
                    )
                      .array()
                      .describe('Data array'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'N?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/database',
    describeRoute({
      summary: 'Get activity graph data (long-term data)',
      tags: ['Metrics'],
      operationId: 'get_activity_metrics_database',
      description: 'Request long-term data needed to generate the activity graph\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1historyGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        until: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/database/clients',
    describeRoute({
      summary: 'Get per-client activity graph data (long-term data)',
      tags: ['Metrics'],
      operationId: 'get_client_metrics_database',
      description: 'Request long-term data needed to generate the client activity graph\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1history1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
