import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const dhcpHandler = new Hono()
  .get(
    '/dhcp/leases',
    describeRoute({
      summary: 'Get currently active DHCP leases',
      tags: ['DHCP'],
      operationId: 'get_dhcp',
      description: 'This API hook returns the currently active DHCP leases.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'leases?': type(
                      type({
                        'expires?': type('number.integer').describe(
                          'Expiration time (0 = infinite lease, never expires)',
                        ),
                        'name?': type('string').describe('Hostname'),
                        'hwaddr?': type('string').describe('Hardware (MAC) address'),
                        'ip?': type('string').describe('IP address'),
                        'clientid?': type('string').describe('Client ID'),
                      }),
                    )
                      .array()
                      .describe('DHCP leases'),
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
  .delete(
    '/dhcp/leases/:ip',
    describeRoute({
      summary: 'Remove DHCP lease',
      tags: ['DHCP'],
      operationId: 'delete_dhcp',
      description:
        'This API hook removes a currently active DHCP lease.\nManaging DHCP leases is only possible when the DHCP server is enabled.\n*Note:* There will be no content on success.\n',
      responses: {
        '204': { description: 'Item deleted' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                invalid_ip: {
                  summary:
                    'The ip in the URI is missing or not a valid IP address (the hint is the received ip)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'The provided IP address is invalid',
                      hint: '192.168.2',
                    },
                    took: 0.003,
                  },
                },
                delete_failed: {
                  summary: 'The lease could not be deleted',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Failed to delete DHCP lease',
                      hint: 'DHCP is not enabled',
                    },
                    took: 0.003,
                  },
                },
              },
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
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
              },
            },
          },
        },
        '503': {
          description: 'The resolver did not remove the lease in time, the request can be repeated',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'error?': type({
                      'key?': type('string').describe('Machine-readable error type'),
                      'message?': type('string').describe('Human-readable error message'),
                      'hint?': type('string | null').describe('Further details'),
                    }),
                  }).describe('Service unavailable (temporarily, try again)'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
              examples: {
                timeout: {
                  summary: 'The resolver did not remove the lease in time',
                  value: {
                    error: {
                      key: 'service_unavailable',
                      message: 'Failed to delete DHCP lease',
                      hint: 'timed out waiting for the resolver to remove the lease',
                    },
                    took: 5.002,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', type({ ip: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
