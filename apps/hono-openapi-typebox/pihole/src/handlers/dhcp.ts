import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      leases: Type.Optional(
                        Type.Array(
                          Type.Object({
                            expires: Type.Optional(
                              Type.Integer({
                                description: 'Expiration time (0 = infinite lease, never expires)',
                                examples: [1675671991],
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({ description: 'Hostname', examples: ['raspberrypi'] }),
                            ),
                            hwaddr: Type.Optional(
                              Type.String({
                                description: 'Hardware (MAC) address',
                                examples: ['00:00:00:00:00:00'],
                              }),
                            ),
                            ip: Type.Optional(
                              Type.String({
                                description: 'IP address',
                                examples: ['192.168.2.111'],
                              }),
                            ),
                            clientid: Type.Optional(
                              Type.String({
                                description: 'Client ID',
                                examples: ['00:00:00:00:00:00'],
                              }),
                            ),
                          }),
                          { description: 'DHCP leases' },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        error: Type.Optional(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                description: 'Machine-readable error type',
                                examples: ['service_unavailable'],
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({
                                description: 'Human-readable error message',
                                examples: ['Failed to delete DHCP lease'],
                              }),
                            ),
                            hint: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Further details' }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      },
                      { description: 'Service unavailable (temporarily, try again)' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ ip: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
