import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z.object({
                    leases: z
                      .array(
                        z.object({
                          expires: z
                            .int()
                            .meta({
                              description: 'Expiration time (0 = infinite lease, never expires)',
                              examples: [1675671991],
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Hostname', examples: ['raspberrypi'] })
                            .exactOptional(),
                          hwaddr: z
                            .string()
                            .meta({
                              description: 'Hardware (MAC) address',
                              examples: ['00:00:00:00:00:00'],
                            })
                            .exactOptional(),
                          ip: z
                            .string()
                            .meta({ description: 'IP address', examples: ['192.168.2.111'] })
                            .exactOptional(),
                          clientid: z
                            .string()
                            .meta({ description: 'Client ID', examples: ['00:00:00:00:00:00'] })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'DHCP leases' })
                      .exactOptional(),
                  }),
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
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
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
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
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
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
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
                z.intersection(
                  z
                    .object({
                      error: z
                        .object({
                          key: z
                            .string()
                            .meta({
                              description: 'Machine-readable error type',
                              examples: ['service_unavailable'],
                            })
                            .exactOptional(),
                          message: z
                            .string()
                            .meta({
                              description: 'Human-readable error message',
                              examples: ['Failed to delete DHCP lease'],
                            })
                            .exactOptional(),
                          hint: z
                            .string()
                            .nullable()
                            .meta({ description: 'Further details' })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Service unavailable (temporarily, try again)' }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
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
    validator('param', z.object({ ip: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
