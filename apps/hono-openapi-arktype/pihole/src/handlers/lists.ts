import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ list: 'string' })),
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
                type(
                  type(Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1,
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
      'json',
      type(
        type(
          type(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1).and(
            type({ 'type?': type("'allow' | 'block'").describe('Type of list') }),
          ),
        ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
      ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'lists?': type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  'address?':
                                    Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                                }),
                              ).and(
                                Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1,
                              ),
                            ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
                          ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
                        ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
                      ).and(
                        type({
                          'id?': type('number.integer').describe('Database ID'),
                          'date_added?': type('number.integer').describe(
                            'Unix timestamp of item addition',
                          ),
                          'date_modified?': type('number.integer').describe(
                            'Unix timestamp of last item modification',
                          ),
                          'date_updated?': type('number.integer').describe(
                            'Unix timestamp of last update of list content',
                          ),
                          'number?': type('number.integer').describe(
                            'Number of VALID domains on this list',
                          ),
                          'invalid_domains?': type('number.integer').describe(
                            'Number of INVALID domains on this list',
                          ),
                          'abp_entries?': type('number.integer').describe(
                            'Number of ABP entries on this list',
                          ),
                          'status?': type('number.integer').describe('List status'),
                        }),
                      ),
                    )
                      .array()
                      .describe('Array of lists'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ 'type?': "'allow' | 'block'" })),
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
                type(
                  type(Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    type({
                      'processed?': type(
                        type({
                          'success?': type(
                            type({
                              'item?': type('string').describe(
                                'List that was added to the database',
                              ),
                            }),
                          )
                            .array()
                            .describe(
                              'Array of lists that were successfully added to the database.\n',
                            ),
                          'errors?': type(
                            type({
                              'item?': type('string').describe(
                                'List that could not be added to the database',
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
                          'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
                        ),
                    }),
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type({
                    'error?': type({
                      'key?': type('string').describe('Machine-readable error type'),
                      'message?': type('string').describe('Human-readable error message'),
                      'hint?': type('string | null').describe('Further details'),
                    }),
                  }).describe('Bad request'),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ type: "'allow' | 'block'" })),
    validator(
      'json',
      type(
        type(
          type(
            type({
              'address?': type(type('string').describe('Address of the list')).or(
                type('string[]').describe('array of list addresses'),
              ),
            }),
          ).and(
            type({
              'comment?': type('string | null').describe(
                'User-provided free-text comment for this list',
              ),
            }),
          ),
        ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
      ).and(type({ 'enabled?': type('boolean').describe('Status of domain') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
