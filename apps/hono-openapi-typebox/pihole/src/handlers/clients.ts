import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const clientsHandler = new Hono()
  .get(
    '/clients/:client',
    describeRoute({
      summary: 'Get clients',
      tags: ['Client management'],
      operationId: 'get_clients',
      description:
        '`{client}` is optional. If it is specified, it will result in only the requested client being returned. This parameter needs to be URI-encoded.\n\nValid combinations are:\n- `/api/clients` (all clients)\n- `/api/clients/my_client` (client identical to `my_client`)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
              examples: {
                clients: {
                  $ref: '#/paths/~1clients/get/responses/200/content/application~1json/examples/clients',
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
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:client',
    describeRoute({
      summary: 'Replace client',
      tags: ['Client management'],
      operationId: 'replace_client',
      description:
        'Items may be updated by replacing them. `{client}` is required and needs to be URI-encoded.\n\nEnsure to send all the required parameters (such as `comment` or `groups`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      responses: {
        '200': {
          description: 'Created or Updated Item',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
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
                item_missing: {
                  summary: 'Client to be modified is missing',
                  value: {
                    error: {
                      key: 'uri_error',
                      message: 'Invalid request: Specify item in URI',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_payload: {
                  $ref: '#/paths/~1clients/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  $ref: '#/paths/~1clients/post/responses/400/content/application~1json/examples/duplicate',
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
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Intersect([
            Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
            Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
          ]),
          Paths1authDeleteResponses404ContentApplication1jsonSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:client',
    describeRoute({
      summary: 'Delete client',
      tags: ['Client management'],
      operationId: 'delete_client',
      description:
        '*Note:* There will be no content on success. `{client}` is required and needs to be URI-encoded.\n',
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
                item_missing: {
                  $ref: '#/paths/~1clients~1{client}/put/responses/400/content/application~1json/examples/item_missing',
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
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ client: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients',
    describeRoute({
      summary: 'List all clients',
      tags: ['Client management'],
      operationId: 'list_clients',
      description:
        'Returns the full list of clients configured on your Pi-hole.\n\nThis is the collection form of `GET /api/clients/{client}` (see `get_clients`)\nand returns the same array schema without requiring a `{client}` path parameter.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      clients: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Type.Object({
                              client: Type.Optional(
                                Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                              ),
                            }),
                            Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                            Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
                            Type.Object({
                              id: Type.Optional(
                                Type.Integer({
                                  description: 'Database ID',
                                  examples: [1],
                                  readOnly: true,
                                }),
                              ),
                              date_added: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of item addition',
                                  examples: [1611239095],
                                  readOnly: true,
                                }),
                              ),
                              date_modified: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of last item modification',
                                  examples: [1611239099],
                                  readOnly: true,
                                }),
                              ),
                              name: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'hostname (only if available)',
                                    examples: ['localhost'],
                                    readOnly: true,
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                          ]),
                          { description: 'Array of clients' },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
              examples: {
                clients: {
                  value: {
                    clients: [
                      {
                        client: '127.0.0.1',
                        name: 'localhost',
                        comment: 'comment',
                        id: 1,
                        date_added: 1604871899,
                        date_modified: 1604871899,
                      },
                      {
                        client: '::1',
                        name: 'ip6-localhost',
                        comment: null,
                        id: 2,
                        date_added: 1611322675,
                        date_modified: 1611325497,
                      },
                    ],
                    took: 0.012,
                    processed: {
                      success: [{ item: '127.0.0.1' }],
                      failed: [{ item: '127.0.0.2', error: 'The item is already present' }],
                    },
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/clients',
    describeRoute({
      summary: 'Add new client',
      tags: ['Client management'],
      operationId: 'add_client',
      description:
        'Creates a new client in the `clients` object. The `{client}` itself is specified in the request body (POST JSON).\n\nClients may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).\n\nNote that client recognition by IP addresses (incl. subnet ranges) is preferred over MAC address, host name or interface recognition as the two latter will only be available after some time.\nFurthermore, MAC address recognition only works for devices at most one networking hop away from your Pi-hole.\n\nOn success, a new resource is created at `/clients/{client}`.\n\nThe `database_error` with message `The item is already present` error indicates that this client already exists.\n',
      responses: {
        '201': {
          description: 'Created item',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Type.Object({
                      processed: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              success: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    item: Type.Optional(
                                      Type.String({
                                        description: 'Client that was added to the database',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Array of clients that were successfully added to the database.\n',
                                  },
                                ),
                              ),
                              errors: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    item: Type.Optional(
                                      Type.String({
                                        description:
                                          'Client that could not be added to the database',
                                      }),
                                    ),
                                    error: Type.Optional(
                                      Type.String({ description: 'Error message' }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Array of errors that occurred during processing.\n',
                                  },
                                ),
                              ),
                            },
                            {
                              description:
                                'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
                              examples: [
                                {
                                  success: [{ item: '127.0.0.1' }, { item: '::1' }],
                                  errors: [
                                    { item: '192.168.2.5', error: 'The item is already present' },
                                  ],
                                },
                              ],
                            },
                          ),
                          Type.Null(),
                        ]),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
          headers: { Location: { $ref: '#/paths/~1lists/post/responses/201/headers/Location' } },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                  ]),
                ),
              ),
              examples: {
                no_payload: {
                  summary: 'No JSON payload found',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Invalid request body data (no valid JSON)',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                duplicate: {
                  summary: 'Database error',
                  value: {
                    error: {
                      key: 'database_error',
                      message: 'Could not add to gravity database',
                      hint: 'The item is already present',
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
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Intersect([
            Type.Object({
              client: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'client IP / MAC / hostname / interface',
                    examples: ['127.0.0.1'],
                  }),
                  Type.Array(Type.String(), {
                    description: 'array of client IPs / MACs / hostnames / interfaces',
                    examples: [['127.0.0.1', '192.168.2.12']],
                  }),
                ]),
              ),
            }),
            Type.Object({
              comment: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'User-provided free-text comment for this client',
                    examples: ['Some comment for this client'],
                    default: null,
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            Type.Object({
              groups: Type.Optional(
                Type.Array(Type.Integer(), { description: 'Array of group IDs', default: [0] }),
              ),
            }),
          ]),
          Paths1authDeleteResponses404ContentApplication1jsonSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/_suggestions',
    describeRoute({
      summary: 'Get client suggestions',
      tags: ['Client management'],
      operationId: 'get_client_suggestions',
      description:
        'Returns a list of unconfigured clients that have been seen by Pi-hole. By default, this list is limited to 50 clients. Clients are ordered by when your Pi-hole has received the last query from this client (most recent first)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      clients: Type.Optional(
                        Type.Array(
                          Type.Object({
                            hwaddr: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['12:34:56:78:9A:BC'] }),
                                Type.Null(),
                              ]),
                            ),
                            macVendor: Type.Optional(
                              Type.Union([
                                Type.String({ examples: ['Espressif Inc.'] }),
                                Type.Null(),
                              ]),
                            ),
                            lastQuery: Type.Optional(Type.Integer({ examples: [1683305917] })),
                            addresses: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'Comma-separated list of IP addresses',
                                  examples: ['127.0.0.1,::1'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            names: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'Comma-separated list of hostnames (if available)',
                                  examples: ['localhost,ip6-localhost'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
