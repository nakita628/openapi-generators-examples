import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    validator('param', v.object({ client: v.string() })),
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
                v.intersect([
                  v.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
                  v.lazy(() => Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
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
    validator('param', v.object({ client: v.string() })),
    validator(
      'json',
      v.intersect([
        v.intersect([
          v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
          v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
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
                v.intersect([
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
      },
    }),
    validator('param', v.object({ client: v.string() })),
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
                v.intersect([
                  v.partial(
                    v.object({
                      clients: v.pipe(
                        v.array(
                          v.intersect([
                            v.partial(
                              v.object({
                                client: v.lazy(
                                  () =>
                                    Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                                ),
                              }),
                            ),
                            v.lazy(
                              () =>
                                Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                            ),
                            v.lazy(
                              () =>
                                Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
                            ),
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Database ID'),
                                  v.metadata({ examples: [1], readOnly: true }),
                                ),
                                date_added: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Unix timestamp of item addition'),
                                  v.metadata({ examples: [1611239095], readOnly: true }),
                                ),
                                date_modified: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Unix timestamp of last item modification'),
                                  v.metadata({ examples: [1611239099], readOnly: true }),
                                ),
                                name: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('hostname (only if available)'),
                                  v.metadata({ examples: ['localhost'], readOnly: true }),
                                ),
                              }),
                            ),
                          ]),
                        ),
                        v.description('Array of clients'),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
                  v.partial(
                    v.object({
                      processed: v.pipe(
                        v.nullable(
                          v.partial(
                            v.object({
                              success: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      item: v.pipe(
                                        v.string(),
                                        v.description('Client that was added to the database'),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description(
                                  'Array of clients that were successfully added to the database.\n',
                                ),
                              ),
                              errors: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      item: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Client that could not be added to the database',
                                        ),
                                      ),
                                      error: v.pipe(v.string(), v.description('Error message')),
                                    }),
                                  ),
                                ),
                                v.description('Array of errors that occurred during processing.\n'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
                        ),
                        v.metadata({
                          examples: [
                            {
                              success: [{ item: '127.0.0.1' }, { item: '::1' }],
                              errors: [
                                { item: '192.168.2.5', error: 'The item is already present' },
                              ],
                            },
                          ],
                        }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                ]),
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
                v.intersect([
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.intersect([
        v.intersect([
          v.partial(
            v.object({
              client: v.union([
                v.pipe(
                  v.string(),
                  v.description('client IP / MAC / hostname / interface'),
                  v.metadata({ examples: ['127.0.0.1'] }),
                ),
                v.pipe(
                  v.array(v.string()),
                  v.description('array of client IPs / MACs / hostnames / interfaces'),
                  v.metadata({ examples: [['127.0.0.1', '192.168.2.12']] }),
                ),
              ]),
            }),
          ),
          v.object({
            comment: v.pipe(
              v.optional(v.nullable(v.string()), null),
              v.description('User-provided free-text comment for this client'),
              v.metadata({ examples: ['Some comment for this client'] }),
            ),
          }),
          v.object({
            groups: v.pipe(
              v.optional(v.array(v.pipe(v.number(), v.integer())), [0]),
              v.description('Array of group IDs'),
            ),
          }),
        ]),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      clients: v.array(
                        v.partial(
                          v.object({
                            hwaddr: v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['12:34:56:78:9A:BC'] }),
                            ),
                            macVendor: v.pipe(
                              v.nullable(v.string()),
                              v.metadata({ examples: ['Espressif Inc.'] }),
                            ),
                            lastQuery: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.metadata({ examples: [1683305917] }),
                            ),
                            addresses: v.pipe(
                              v.nullable(v.string()),
                              v.description('Comma-separated list of IP addresses'),
                              v.metadata({ examples: ['127.0.0.1,::1'] }),
                            ),
                            names: v.pipe(
                              v.nullable(v.string()),
                              v.description('Comma-separated list of hostnames (if available)'),
                              v.metadata({ examples: ['localhost,ip6-localhost'] }),
                            ),
                          }),
                        ),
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
    validator(
      'query',
      v.object({
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
