import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.partial(
                    v.object({
                      leases: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              expires: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Expiration time (0 = infinite lease, never expires)',
                                ),
                                v.metadata({ examples: [1675671991] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Hostname'),
                                v.metadata({ examples: ['raspberrypi'] }),
                              ),
                              hwaddr: v.pipe(
                                v.string(),
                                v.description('Hardware (MAC) address'),
                                v.metadata({ examples: ['00:00:00:00:00:00'] }),
                              ),
                              ip: v.pipe(
                                v.string(),
                                v.description('IP address'),
                                v.metadata({ examples: ['192.168.2.111'] }),
                              ),
                              clientid: v.pipe(
                                v.string(),
                                v.description('Client ID'),
                                v.metadata({ examples: ['00:00:00:00:00:00'] }),
                              ),
                            }),
                          ),
                        ),
                        v.description('DHCP leases'),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.pipe(
                    v.partial(
                      v.object({
                        error: v.partial(
                          v.object({
                            key: v.pipe(
                              v.string(),
                              v.description('Machine-readable error type'),
                              v.metadata({ examples: ['service_unavailable'] }),
                            ),
                            message: v.pipe(
                              v.string(),
                              v.description('Human-readable error message'),
                              v.metadata({ examples: ['Failed to delete DHCP lease'] }),
                            ),
                            hint: v.pipe(v.nullable(v.string()), v.description('Further details')),
                          }),
                        ),
                      }),
                    ),
                    v.description('Service unavailable (temporarily, try again)'),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    validator('param', v.object({ ip: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
