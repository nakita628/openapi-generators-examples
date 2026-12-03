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

export const groupsHandler = new Hono()
  .get(
    '/groups/:name',
    describeRoute({
      summary: 'Get groups',
      tags: ['Group management'],
      operationId: 'get_groups',
      description:
        '`{name}` is optional. Specifying it will result in only the requested group being returned.\n\nValid combinations are:\n- `/api/groups` (all groups)\n- `/api/groups/my_group` (group identical to `my_group`)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
              examples: {
                groups: {
                  $ref: '#/paths/~1groups/get/responses/200/content/application~1json/examples/groups',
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:name',
    describeRoute({
      summary: 'Replace group',
      tags: ['Group management'],
      operationId: 'replace_group',
      description:
        'Items may be updated by replacing them. `{name}` is required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nBy specifying a different `name`, the group with the former name as specified in the URI will be renamed.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      responses: {
        '200': {
          description: 'Created or Updated Item',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1groupsPostResponses201ContentApplication1jsonSchemaAllOf1,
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
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
              examples: {
                item_missing: {
                  summary: 'Group to be modified is missing',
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
                  $ref: '#/paths/~1groups/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  $ref: '#/paths/~1groups/post/responses/400/content/application~1json/examples/duplicate',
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            name: Type.Optional(
              Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
            ),
          }),
          Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1,
          Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:name',
    describeRoute({
      summary: 'Delete group',
      tags: ['Group management'],
      operationId: 'delete_group',
      description: '*Note:* There will be no content on success.\n',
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
                  $ref: '#/paths/~1groups~1{name}/put/responses/400/content/application~1json/examples/item_missing',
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups',
    describeRoute({
      summary: 'List all groups',
      tags: ['Group management'],
      operationId: 'list_groups',
      description:
        'Returns the full list of groups configured on your Pi-hole.\n\nThis is the collection form of `GET /api/groups/{name}` (see `get_groups`)\nand returns the same array schema without requiring a `{name}` path parameter.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      groups: Type.Optional(
                        Type.Array(
                          Type.Intersect([
                            Paths1groups1NamePutRequestBodyContentApplication1jsonSchemaAllOf0,
                            Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1,
                            Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2,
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
                            }),
                          ]),
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
              examples: {
                groups: {
                  value: {
                    groups: [
                      {
                        name: 'Default',
                        comment: 'The default group',
                        enabled: true,
                        id: 0,
                        date_added: 1594670974,
                        date_modified: 1611157897,
                      },
                      {
                        name: 'a',
                        comment: null,
                        enabled: true,
                        id: 5,
                        date_added: 1604871899,
                        date_modified: 1604871899,
                      },
                    ],
                    took: 0.003,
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      summary: 'Add new group',
      tags: ['Group management'],
      operationId: 'add_group',
      description:
        'Creates a new group in the `groups` object. The `{group}` itself is specified in the request body (POST JSON).\n\nOn success, a new resource is created at `/groups/{name}`.\n\nThe `database_error` with message `The item is already present` error indicates that a group with the same name already exists.\n',
      responses: {
        '201': {
          description: 'Created item',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                                        description: 'Group that was added to the database',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Array of groups that were successfully added to the database.\n',
                                  },
                                ),
                              ),
                              errors: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    item: Type.Optional(
                                      Type.String({
                                        description:
                                          'Group that could not be added to the database',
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
                                'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
                              examples: [
                                {
                                  success: [{ item: 'Home-Automation' }, { item: 'Children' }],
                                  errors: [
                                    { item: 'Garden', error: 'The item is already present' },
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
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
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
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            name: Type.Optional(
              Type.Union([
                Type.String({ description: 'Group name', examples: ['test_group'] }),
                Type.Array(Type.String(), {
                  description: 'array of group names',
                  examples: [['test1', 'test2', 'test3']],
                }),
              ]),
            ),
          }),
          Type.Object({
            comment: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'User-provided free-text comment for this group',
                  examples: ['Some comment for this group'],
                  default: null,
                }),
                Type.Null(),
              ]),
            ),
          }),
          Type.Object({
            enabled: Type.Optional(
              Type.Boolean({ description: 'Status of item', examples: [true], default: true }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
