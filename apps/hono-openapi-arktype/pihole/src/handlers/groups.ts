import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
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
                type(
                  type(Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    Paths1groupsPostResponses201ContentApplication1jsonSchemaAllOf1,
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'json',
      type(
        type(
          type({
            'name?':
              Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
          }),
        ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
      ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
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
    validator('param', type({ name: 'string' })),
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
                type(
                  type({
                    'groups?': type(
                      type(
                        type(
                          type(
                            Paths1groups1NamePutRequestBodyContentApplication1jsonSchemaAllOf0,
                          ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
                        ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
                      ).and(
                        type({
                          'id?': type('number.integer').describe('Database ID'),
                          'date_added?': type('number.integer').describe(
                            'Unix timestamp of item addition',
                          ),
                          'date_modified?': type('number.integer').describe(
                            'Unix timestamp of last item modification',
                          ),
                        }),
                      ),
                    ).array(),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type(Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
                    type({
                      'processed?': type(
                        type({
                          'success?': type(
                            type({
                              'item?': type('string').describe(
                                'Group that was added to the database',
                              ),
                            }),
                          )
                            .array()
                            .describe(
                              'Array of groups that were successfully added to the database.\n',
                            ),
                          'errors?': type(
                            type({
                              'item?': type('string').describe(
                                'Group that could not be added to the database',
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
                          'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
          type({
            'name?': type(type('string').describe('Group name')).or(
              type('string[]').describe('array of group names'),
            ),
          }),
        ).and(
          type({
            'comment?': type('string | null').describe(
              'User-provided free-text comment for this group',
            ),
          }),
        ),
      ).and(type({ 'enabled?': type('boolean').describe('Status of item') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
