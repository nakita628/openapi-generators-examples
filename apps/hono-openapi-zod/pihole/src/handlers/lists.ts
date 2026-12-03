import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const listsHandler = new Hono()
  .get(
    '/lists/:list',
    describeRoute({
      summary: 'Get lists',
      tags: ['List management'],
      operationId: 'get_lists',
      description:
        '`{list}` is optional. Specifying it will result in only the requested list being returned.\n\nValid combinations are:\n- `/api/lists` (all lists)\n- `/api/lists/my_list` (list identical to `my_list`)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                lists: {
                  $ref: '#/paths/~1lists/get/responses/200/content/application~1json/examples/lists',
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
      },
    }),
    validator('param', z.object({ list: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list',
    describeRoute({
      summary: 'Replace list',
      tags: ['List management'],
      operationId: 'replace_lists',
      description:
        'Items may be updated by replacing them. `{list}` and `{listtype}` are required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      responses: {
        '200': {
          description: 'Created or Updated Item',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
                    z.lazy(() => Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                item_missing: {
                  summary: 'List to be modified is missing',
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
                  $ref: '#/paths/~1lists/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  $ref: '#/paths/~1lists/post/responses/400/content/application~1json/examples/duplicate',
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
      },
    }),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
            z.object({
              type: z
                .enum(['allow', 'block'])
                .meta({ description: 'Type of list', examples: ['block'] })
                .exactOptional(),
            }),
          ),
          z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
        ),
        z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lists/:list',
    describeRoute({
      summary: 'Delete list',
      tags: ['List management'],
      operationId: 'delete_lists',
      description:
        '`{list}` and `{listtype}` are required.\n*Note:* There will be no content on success.\n',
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
                item_missing: {
                  $ref: '#/paths/~1lists~1{list}/put/responses/400/content/application~1json/examples/item_missing',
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists',
    describeRoute({
      summary: 'List all lists',
      tags: ['List management'],
      operationId: 'list_lists',
      description:
        'Returns the full list of subscribed lists configured on your Pi-hole.\n\nThis is the collection form of `GET /api/lists/{list}` (see `get_lists`)\nand returns the same array schema without requiring a `{list}` path parameter.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    lists: z
                      .array(
                        z.intersection(
                          z.intersection(
                            z.intersection(
                              z.intersection(
                                z.intersection(
                                  z.object({
                                    address: z
                                      .lazy(
                                        () =>
                                          Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                                      )
                                      .exactOptional(),
                                  }),
                                  z.lazy(
                                    () =>
                                      Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1,
                                  ),
                                ),
                                z.lazy(
                                  () =>
                                    Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
                                ),
                              ),
                              z.lazy(
                                () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
                              ),
                            ),
                            z.lazy(
                              () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
                            ),
                          ),
                          z.object({
                            id: z
                              .int()
                              .meta({ description: 'Database ID', examples: [1], readOnly: true })
                              .exactOptional(),
                            date_added: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of item addition',
                                examples: [1611239095],
                                readOnly: true,
                              })
                              .exactOptional(),
                            date_modified: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of last item modification',
                                examples: [1611239099],
                                readOnly: true,
                              })
                              .exactOptional(),
                            date_updated: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of last update of list content',
                                examples: [1608435667],
                                readOnly: true,
                              })
                              .exactOptional(),
                            number: z
                              .int()
                              .meta({
                                description: 'Number of VALID domains on this list',
                                examples: [20566],
                                readOnly: true,
                              })
                              .exactOptional(),
                            invalid_domains: z
                              .int()
                              .meta({
                                description: 'Number of INVALID domains on this list',
                                examples: [0],
                                readOnly: true,
                              })
                              .exactOptional(),
                            abp_entries: z
                              .int()
                              .meta({
                                description: 'Number of ABP entries on this list',
                                examples: [0],
                                readOnly: true,
                              })
                              .exactOptional(),
                            status: z
                              .int()
                              .meta({ description: 'List status', examples: [2], readOnly: true })
                              .exactOptional(),
                          }),
                        ),
                      )
                      .meta({ description: 'Array of lists' })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                lists: {
                  value: {
                    lists: [
                      {
                        address: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                        comment: 'Migrated from /etc/pihole/adlists.list',
                        groups: [0],
                        enabled: true,
                        id: 1,
                        date_added: 1594670974,
                        date_modified: 1595279300,
                      },
                      {
                        address: 'https://mirror1.malwaredomains.com/files/justdomains',
                        comment: 'Migrated from /etc/pihole/adlists.list',
                        groups: [0],
                        enabled: true,
                        id: 2,
                        date_added: 1594670974,
                        date_modified: 1594670974,
                      },
                    ],
                    took: 0.012,
                    processed: null,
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
      },
    }),
    validator('query', z.object({ type: z.enum(['allow', 'block']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      summary: 'Add new list',
      tags: ['List management'],
      operationId: 'add_list',
      description:
        'Creates a new list in the `lists` object. The `{list}` itself is specified in the request body (POST JSON).\n\nlists may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).</p>\n\nNote that list recognition by IP addresses (incl. subnet ranges) is preferred over MAC address, host name or interface recognition as the two latter will only be available after some time.\nFurthermore, MAC address recognition only works for devices at most one networking hop away from your Pi-hole.\n\nOn success, a new resource is created at `/lists/{list}`.\n\nThe `database_error` with message `The item is already present` error indicates that this list already exists.\n',
      responses: {
        '201': {
          description: 'Created item',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
                    z.object({
                      processed: z
                        .object({
                          success: z
                            .array(
                              z.object({
                                item: z
                                  .string()
                                  .meta({ description: 'List that was added to the database' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description:
                                'Array of lists that were successfully added to the database.\n',
                            })
                            .exactOptional(),
                          errors: z
                            .array(
                              z.object({
                                item: z
                                  .string()
                                  .meta({
                                    description: 'List that could not be added to the database',
                                  })
                                  .exactOptional(),
                                error: z
                                  .string()
                                  .meta({ description: 'Error message' })
                                  .exactOptional(),
                              }),
                            )
                            .meta({
                              description: 'Array of errors that occurred during processing.\n',
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
                          examples: [
                            {
                              success: [
                                {
                                  item: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                },
                                { item: 'https://mirror1.malwaredomains.com/files/justdomains' },
                              ],
                              errors: [
                                {
                                  item: 'https://raw.githubusercontent.com/abc/def/master/hosts',
                                  error: 'The item is already present',
                                },
                              ],
                            },
                          ],
                        })
                        .exactOptional(),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
          headers: {
            Location: { description: 'Location of created resource', schema: { type: 'string' } },
          },
        },
        '400': {
          description: 'Bad request',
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
                            .meta({ description: 'Machine-readable error type' })
                            .exactOptional(),
                          message: z
                            .string()
                            .meta({ description: 'Human-readable error message' })
                            .exactOptional(),
                          hint: z
                            .string()
                            .nullable()
                            .meta({ description: 'Further details' })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Bad request' }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
    validator('query', z.object({ type: z.enum(['allow', 'block']) })),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              address: z
                .xor([
                  z
                    .string()
                    .meta({
                      description: 'Address of the list',
                      examples: ['https://hosts-file.net/ad_servers.txt'],
                    }),
                  z
                    .array(z.string())
                    .meta({
                      description: 'array of list addresses',
                      examples: [['https://hosts-file.net/ad_servers.txt']],
                    }),
                ])
                .exactOptional(),
            }),
            z.object({
              comment: z
                .string()
                .nullable()
                .default(null)
                .meta({
                  description: 'User-provided free-text comment for this list',
                  examples: ['Some comment for this list'],
                })
                .exactOptional(),
            }),
          ),
          z.object({
            groups: z
              .array(z.int())
              .default([0])
              .meta({ description: 'Array of group IDs' })
              .exactOptional(),
          }),
        ),
        z.object({
          enabled: z
            .boolean()
            .default(true)
            .meta({ description: 'Status of domain', examples: [true] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
