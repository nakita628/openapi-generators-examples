import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ client: 'string' })),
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
                type(
                  type(Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1,
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ client: 'string' })),
    validator(
      'json',
      type(
        type(Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1).and(
          Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
        ),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
      },
    }),
    validator('param', type({ client: 'string' })),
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
                type(
                  type({
                    'clients?': type(
                      type(
                        type(
                          type(
                            type({
                              'client?':
                                Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                            }),
                          ).and(
                            Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                          ),
                        ).and(
                          Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
                        ),
                      ).and(
                        type({
                          'id?': type('number.integer').describe('Database ID'),
                          'date_added?': type('number.integer').describe(
                            'Unix timestamp of item addition',
                          ),
                          'date_modified?': type('number.integer').describe(
                            'Unix timestamp of last item modification',
                          ),
                          'name?': type('string | null').describe('hostname (only if available)'),
                        }),
                      ),
                    )
                      .array()
                      .describe('Array of clients'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type(Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    type({
                      'processed?': type(
                        type({
                          'success?': type(
                            type({
                              'item?': type('string').describe(
                                'Client that was added to the database',
                              ),
                            }),
                          )
                            .array()
                            .describe(
                              'Array of clients that were successfully added to the database.\n',
                            ),
                          'errors?': type(
                            type({
                              'item?': type('string').describe(
                                'Client that could not be added to the database',
                              ),
                              'error?': type('string').describe('Error message'),
                            }),
                          )
                            .array()
                            .describe('Array of errors that occurred during processing.\n'),
                        }),
                      )
                        .or('null')
                        .describe(
                          'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
                        ),
                    }),
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1authDeleteResponses404ContentApplication1jsonSchema).and(
                  Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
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
                type(Paths1authDeleteResponses404ContentApplication1jsonSchema).and(
                  Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type(
        type(
          type(
            type({
              'client?': type(type('string').describe('client IP / MAC / hostname / interface')).or(
                type('string[]').describe('array of client IPs / MACs / hostnames / interfaces'),
              ),
            }),
          ).and(
            type({
              'comment?': type('string | null').describe(
                'User-provided free-text comment for this client',
              ),
            }),
          ),
        ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type({
                    'clients?': type(
                      type({
                        'hwaddr?': 'string | null',
                        'macVendor?': 'string | null',
                        'lastQuery?': 'number.integer',
                        'addresses?': type('string | null').describe(
                          'Comma-separated list of IP addresses',
                        ),
                        'names?': type('string | null').describe(
                          'Comma-separated list of hostnames (if available)',
                        ),
                      }),
                    ).array(),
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
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
