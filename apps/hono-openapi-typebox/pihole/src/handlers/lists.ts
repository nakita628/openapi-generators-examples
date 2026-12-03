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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ list: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1,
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
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
          Type.Object({
            type: Type.Optional(
              Type.Union([Type.Literal('allow'), Type.Literal('block')], {
                description: 'Type of list',
                examples: ['block'],
              }),
            ),
          }),
          Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
          Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
        ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      lists: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Type.Object({
                              address: Type.Optional(
                                Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                              ),
                            }),
                            Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1,
                            Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
                            Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
                            Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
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
                              date_updated: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of last update of list content',
                                  examples: [1608435667],
                                  readOnly: true,
                                }),
                              ),
                              number: Type.Optional(
                                Type.Integer({
                                  description: 'Number of VALID domains on this list',
                                  examples: [20566],
                                  readOnly: true,
                                }),
                              ),
                              invalid_domains: Type.Optional(
                                Type.Integer({
                                  description: 'Number of INVALID domains on this list',
                                  examples: [0],
                                  readOnly: true,
                                }),
                              ),
                              abp_entries: Type.Optional(
                                Type.Integer({
                                  description: 'Number of ABP entries on this list',
                                  examples: [0],
                                  readOnly: true,
                                }),
                              ),
                              status: Type.Optional(
                                Type.Integer({
                                  description: 'List status',
                                  examples: [2],
                                  readOnly: true,
                                }),
                              ),
                            }),
                          ]),
                          { description: 'Array of lists' },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
          type: Type.Optional(Type.Union([Type.Literal('allow'), Type.Literal('block')])),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                                        description: 'List that was added to the database',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Array of lists that were successfully added to the database.\n',
                                  },
                                ),
                              ),
                              errors: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    item: Type.Optional(
                                      Type.String({
                                        description: 'List that could not be added to the database',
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
                                'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
                              examples: [
                                {
                                  success: [
                                    {
                                      item: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                    },
                                    {
                                      item: 'https://mirror1.malwaredomains.com/files/justdomains',
                                    },
                                  ],
                                  errors: [
                                    {
                                      item: 'https://raw.githubusercontent.com/abc/def/master/hosts',
                                      error: 'The item is already present',
                                    },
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
          headers: {
            Location: { description: 'Location of created resource', schema: { type: 'string' } },
          },
        },
        '400': {
          description: 'Bad request',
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
                              Type.String({ description: 'Machine-readable error type' }),
                            ),
                            message: Type.Optional(
                              Type.String({ description: 'Human-readable error message' }),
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
                      { description: 'Bad request' },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
        Type.Object({ type: Type.Union([Type.Literal('allow'), Type.Literal('block')]) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            address: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Address of the list',
                  examples: ['https://hosts-file.net/ad_servers.txt'],
                }),
                Type.Array(Type.String(), {
                  description: 'array of list addresses',
                  examples: [['https://hosts-file.net/ad_servers.txt']],
                }),
              ]),
            ),
          }),
          Type.Object({
            comment: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'User-provided free-text comment for this list',
                  examples: ['Some comment for this list'],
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
          Type.Object({
            enabled: Type.Optional(
              Type.Boolean({ description: 'Status of domain', examples: [true], default: true }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
