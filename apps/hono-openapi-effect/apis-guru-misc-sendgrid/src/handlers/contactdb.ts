import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ContactdbCustomFieldWithIdSchema,
  ContactdbListSchema,
  ContactdbRecipientSchema,
  ContactdbRecipientCountSchema,
  ContactdbRecipientResponseSchema,
  ContactdbSegmentsSchema,
  ContactdbSegmentsConditionsSchema,
  ContactdbSegmentsWithIdSchema,
  GlobalErrorResponseSchemaSchema,
} from '../components'

export const contactdbHandler = new Hono()
  .get(
    '/contactdb/custom_fields',
    describeRoute({
      description: '**This endpoint allows you to retrieve all custom fields.**',
      operationId: 'GET_contactdb-custom_fields',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    custom_fields: [
                      { id: 6234, name: 'age', type: 'number' },
                      { id: 6233, name: 'country', type: 'text' },
                      { id: 6235, name: 'favorite_color', type: 'text' },
                      { id: 6239, name: 'fname', type: 'text' },
                      { id: 6240, name: 'lname', type: 'text' },
                      { id: 49439, name: 'pet', type: 'text' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ custom_fields: Schema.Array(ContactdbCustomFieldWithIdSchema) }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all custom fields',
      tags: ['Contacts API - Custom Fields'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/custom_fields',
    describeRoute({
      description:
        '**This endpoint allows you to create a custom field.**\n\n**You can create up to 120 custom fields.**',
      operationId: 'POST_contactdb-custom_fields',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 1, name: 'pet', type: 'text' } } },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbCustomFieldWithIdSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: null, message: 'Returned if request body is invalid JSON' },
                      {
                        field: 'type',
                        message: 'Returned if custom field type is invalid or not provided',
                      },
                      { field: 'name', message: 'Returned if custom field name is not provided' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"" : "Returned if request body is invalid JSON"\n"type" : "Returned if custom field type is invalid or not provided"\n"name" : "Returned if custom field name is not provided"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a Custom Field',
      tags: ['Contacts API - Custom Fields'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }).annotate({ jsonSchemaExamples: [{ name: 'pet', type: 'text' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/custom_fields/:custom_field_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a custom field by ID.**',
      operationId: 'GET_contactdb-custom_fields-custom_field_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 1, name: 'pet', type: 'text' } } },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbCustomFieldWithIdSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'invalid id' }] } } },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'Custom field ID does not exist' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"custom_field_id" : "Returned if custom_field_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a Custom Field',
      tags: ['Contacts API - Custom Fields'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/custom_fields/:custom_field_id',
    describeRoute({
      description: '**This endpoint allows you to delete a custom field by ID.**',
      operationId: 'DELETE_contactdb-custom_fields-custom_field_id',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: { response: { value: { message: 'Custom Field delete is processing.' } } },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { message: 'Custom field in use by one or more segment conditions' },
                      { message: 'Custom field ID does not exist' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"id" : "Returned if custom_field_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'Custom field ID does not exist' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"custom_field_id" : "Returned if custom_field_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Custom Field',
      tags: ['Contacts API - Custom Fields'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve all of your recipient lists. If you don't have any lists, an empty array will be returned.**",
      operationId: 'GET_contactdb-lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { lists: [{ id: 1, name: 'the jones', recipient_count: 1 }] } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ lists: Schema.Array(ContactdbListSchema) }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all lists',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists',
    describeRoute({
      description: '**This endpoint allows you to create a list for your recipients.**',
      operationId: 'POST_contactdb-lists',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: { value: { id: 1, name: 'your list name', recipient_count: 0 } },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbListSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: null, message: 'Returned if request body is invalid JSON' },
                      { field: 'name', message: 'Returned if list name is not a string' },
                      {
                        field: 'name',
                        message:
                          'Returned if list name is a duplicate of an existing list or segment',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"name" : "Returned if list name is a duplicate of an existing list or segment"\n"name" : "Returned if list name is not a string"\n"" : "Returned if request body is invalid JSON"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a List',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String }).annotate({
          jsonSchemaExamples: [{ name: 'your list name' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists',
    describeRoute({
      description: '**This endpoint allows you to delete multiple recipient lists.**',
      operationId: 'DELETE_contactdb-lists',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'list id was invalid' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"id" : "Returned if all list ids are not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Multiple lists',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          jsonSchemaExamples: [[1, 2, 3, 4]],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a single recipient list.**',
      operationId: 'GET_contactdb-lists-list_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { id: 1, name: 'listname', recipient_count: 0 } } },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbListSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'invalid id' }] } } },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"list_id" : "Returned if list_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'List ID does not exist' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"list_id" : "Returned if list_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a single list',
      tags: ['Contacts API - Lists'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a specific recipient list with the given ID.**',
      operationId: 'DELETE_contactdb-lists-list_id',
      responses: {
        '202': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'delete_contacts', message: 'delete_contacts not a bool' },
                      { field: 'list_id', message: 'Returned if list_id is not valid' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id is not valid"\n"delete_contacts" : "Returned if delete_contacts is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'List not found: 5' }] } } },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"list_id" : "Returned if list_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a List',
      tags: ['Contacts API - Lists'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_contacts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([true, false]))),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/lists/:list_id',
    describeRoute({
      description:
        '**This endpoint allows you to update the name of one of your recipient lists.**',
      operationId: 'PATCH_contactdb-lists-list_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { id: 1234, name: '2016 iPhone Users', recipient_count: 0 } },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The ID of the list',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The new name for the list' }),
                    ),
                    recipient_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of recipients on the list',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'invalid id' }] } } },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"name" : "Returned if list name is a duplicate of existing list or segment"\n"name" : "Returned if list name is invalid or not provided"\n"list_id" : "Returned if list_id is not valid"\n"" : "Returned if request body is invalid JSON"',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'List ID does not exist' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"list_id" : "Returned if list_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a List',
      tags: ['Contacts API - Lists'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ list_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The new name for your list. ' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'newlistname' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/lists/:list_id/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all recipients on the list with the given ID.**',
      operationId: 'GET_contactdb-lists-list_id-recipients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    recipients: [
                      {
                        created_at: 1433348344,
                        custom_fields: [
                          { id: 6234, name: 'age', type: 'number', value: null },
                          { id: 6233, name: 'country', type: 'text', value: null },
                          { id: 6235, name: 'fname', type: 'text', value: 'Example' },
                          { id: 6239, name: 'lname', type: 'text', value: 'User' },
                          { id: 6240, name: 'lname', type: 'text', value: null },
                        ],
                        email: 'example@example.com',
                        first_name: 'Example',
                        id: 'ZGVWfyZWsuYmFpbmVzQHNlbmRmCmLkLmNv==',
                        last_clicked: 1438616117,
                        last_emailed: 1438613272,
                        last_name: 'User',
                        last_opened: 1438616109,
                        updated_at: 1438616119,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    recipients: Schema.optionalKey(Schema.Array(ContactdbRecipientSchema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'Returned if list_id is not a valid integer' },
                      { field: 'page', message: 'Returned if page is not a valid integer' },
                      { field: 'page', message: 'Returned if page is less than 1' },
                      {
                        field: 'page_size',
                        message: 'Returned if page_size is not a valid integer',
                      },
                      {
                        field: 'page_size',
                        message: 'Returned if page_size is less than 1 or greater than 1000',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id is not a valid integer"\n"page" : "Returned if page is not a valid integer"\n"page" : "Returned if page is less than 1"\n"page_size" : "Returned if page_size is not a valid integer"\n"page_size" : "Returned if page_size is less than 1 or greater than 1000"',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ field: 'list_id', message: 'Returned if list_id is invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: '"list_id" : "Returned if list_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all recipients on a List',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to add multiple recipients to a list.**\n\nAdds existing recipients to a list, passing in the recipient IDs to add. Recipient IDs should be passed exactly as they are returned from recipient endpoints.',
      operationId: 'POST_contactdb-lists-list_id-recipients',
      responses: {
        '201': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'list_id is invalid' },
                      { field: 'recipient_id', message: 'no valid recipients were provided' },
                      { field: null, message: 'no recipients were added' },
                      { field: null, message: 'request body is invalid JSON' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id is not a valid integer"\n"" : "Returned if no valid recipient ids were passed"\n"" : "Returned if no recipients were added"\n"" : "Returned if request body is invalid JSON"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'list_id does not exist' },
                      { field: 'recipient_id', message: 'recipient_id does not exist' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"list_id": "Returned if list_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add Multiple Recipients to a List',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
          jsonSchemaExamples: [['recipient_id1', 'recipient_id2']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    describeRoute({
      description: '**This endpoint allows you to add a single recipient to a list.**',
      operationId: 'POST_contactdb-lists-list_id-recipients-recipient_id',
      responses: {
        '201': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'Returned if list_id is invalid' },
                      { field: 'recipient_id', message: 'Returned if recipient_id is invalid' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id is invalid"\n"recipient_id" : "Returned if recipient_id is invalid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'Returned if list_id does not exist' },
                      { field: 'recipient_id', message: 'Returned if recipient_id does not exist' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id does not exist"\n"recipient_id" : "Returned if recipient_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add a Single Recipient to a List',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          recipient_id: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/lists/:list_id/recipients/:recipient_id',
    describeRoute({
      description: '**This endpoint allows you to delete a single recipient from a list.**',
      operationId: 'DELETE_contactdb-lists-list_id-recipients-recipient_id',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'Returned if list_id is invalid' },
                      { field: 'recipient_id', message: 'no valid recipients were provided' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id is not valid"\n"recipient_id" : "Returned if recipient_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'list_id', message: 'Returned if list_id does not exist' },
                      { field: 'recipient_id', message: 'Returned if recipient_id does not exist' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"list_id" : "Returned if list_id does not exist"\n"recipient_id" : "Returned if recipient_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Single Recipient from a Single List',
      tags: ['Contacts API - Lists'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          recipient_id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          recipient_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of your Marketing Campaigns recipients.**\n\nBatch deletion of a page makes it possible to receive an empty page of recipients before reaching the end of\nthe list of recipients. To avoid this issue; iterate over pages until a 404 is retrieved.',
      operationId: 'GET_contactdb-recipients',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ recipients: Schema.Array(Schema.Struct({})) }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '"page" : "Returned if page is not a valid integer"\n"page" : "Returned if page is less than 1"\n"page_size" : "Returned if page_size is not a valid integer"\n"page_size" : "Returned if page_size is less than 1 or greater than 1000"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to add a Marketing Campaigns recipient.**\n\nYou can add custom field data as a parameter on this endpoint. We have provided an example using some of the default custom fields SendGrid provides.\n\nThe rate limit is three requests every 2 seconds. You can upload 1000  contacts per request. So the maximum upload rate is 1500 recipients per second.',
      operationId: 'POST_contactdb-recipients',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    error_count: 1,
                    error_indices: [2],
                    errors: [{ error_indices: [2], message: 'Invalid email.' }],
                    new_count: 2,
                    persisted_recipients: ['YUBh', 'bWlsbGVyQG1pbGxlci50ZXN0'],
                    updated_count: 0,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbRecipientResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'Request body is not valid json' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"" : "Returned if request body is not valid json"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Add recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ description: 'The email address of the recipient.' }),
            first_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The first name of the recipient.' }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The last name of the recipient.' }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              { age: 25, email: 'example@example.com', first_name: '', last_name: 'User' },
              { age: 25, email: 'example2@example.com', first_name: 'Example', last_name: 'User' },
            ],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to deletes one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of recipient IDs of the recipients you want to delete.',
      operationId: 'DELETE_contactdb-recipients',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'No recipient ids provided' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"" : "Returned if no recipients are deleted"\n"" : "Returned if all of the provided recipient ids are invalid"\n"" : "Returned if request body is not valid json"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({
          jsonSchemaExamples: [['recipient_id1', 'recipient_id2']],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to update one or more recipients.**\n\nThe body of an API call to this endpoint must include an array of one or more recipient objects.\n\nIt is of note that you can add custom field data as parameters on recipient objects. We have provided an example using some of the default custom fields SendGrid provides.',
      operationId: 'PATCH_contactdb-recipients',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactdbRecipientResponseSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'Request body is not valid json' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"" : "Returned if request body is not valid json"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Recipient',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            email: Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
            first_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The first name of the recipient. This is one of the default custom fields.',
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The last name of the recipient. This is one of the default custom fields.',
              }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [{ email: 'jones@example.com', first_name: 'Guy', last_name: 'Jones' }],
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/billable_count',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the number of Marketing Campaigns recipients that you will be billed for.**\n\nYou are billed for marketing campaigns based on the highest number of recipients you have had in your account at one time. This endpoint will allow you to know the current billable count value.',
      operationId: 'GET_contactdb-recipients-billable_count',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { recipient_count: 1234 } } },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbRecipientCountSchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve the count of billable recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/count',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the total number of Marketing Campaigns recipients.**',
      operationId: 'GET_contactdb-recipients-count',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { recipient_count: 1234 } } },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbRecipientCountSchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a Count of Recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/search',
    describeRoute({
      description:
        "**This endpoint allows you to perform a search on all of your Marketing Campaigns recipients.**\n\nfield_name:\n\n* is a variable that is substituted for your actual custom field name from your recipient.\n* Text fields must be url-encoded. Date fields are searchable only by unix timestamp (e.g. 2/2/2015 becomes 1422835200)\n* If field_name is a 'reserved' date field, such as created_at or updated_at, the system will internally convert\nyour epoch time to a date range encompassing the entire day. For example, an epoch time of 1422835600 converts to\nMon, 02 Feb 2015 00:06:40 GMT, but internally the system will search from Mon, 02 Feb 2015 00:00:00 GMT through\nMon, 02 Feb 2015 23:59:59 GMT.",
      operationId: 'GET_contactdb-recipients-search',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    recipients: [
                      {
                        created_at: 1422313607,
                        custom_fields: [{ id: 23, name: 'pet', type: 'text', value: 'Fluffy' }],
                        email: 'jones@example.com',
                        first_name: null,
                        id: 'YUBh',
                        last_clicked: null,
                        last_emailed: null,
                        last_name: 'Jones',
                        last_opened: null,
                        updated_at: 1422313790,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    recipients: Schema.optionalKey(Schema.Array(ContactdbRecipientSchema)),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      {
                        message:
                          'The following parameters are not custom fields or reserved fields: [{field_name}]',
                      },
                      { message: 'No search params are specified' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"" : "Returned if no search params are specified"\n"field" : "Returned if the provided field is invalid or does not exist"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Search recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ '{field_name}': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/recipients/search',
    describeRoute({
      description:
        '<p>\n  Search using segment conditions without actually creating a segment.\n  Body contains a JSON object with <code>conditions</code>, a list of conditions as described below, and an optional <code>list_id</code>, which is a valid list ID for a list to limit the search on.\n</p>\n\n<p>\n  Valid operators for create and update depend on the type of the field for which you are searching.\n</p>\n\n<ul>\n  <li>Dates:\n    <ul>\n      <li>"eq", "ne", "lt" (before), "gt" (after)\n        <ul>\n          <li>You may use MM/DD/YYYY for day granularity or an epoch for second granularity.</li>\n        </ul>\n      </li>\n      <li>"empty", "not_empty"</li>\n      <li>"is within"\n        <ul>\n          <li>You may use an <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 date format</a> or the # of days.</li>\n        </ul>\n      </li>\n    </ul>\n  </li>\n  <li>Text: "contains", "eq" (is - matches the full field), "ne" (is not - matches any field where the entire field is not the condition value), "empty", "not_empty"</li>\n  <li>Numbers: "eq", "lt", "gt", "empty", "not_empty"</li>\n  <li>Email Clicks and Opens: "eq" (opened), "ne" (not opened)</li>\n</ul>\n\n<p>\n  Field values must all be a string.\n</p>\n\n<p>\n  Search conditions using "eq" or "ne" for email clicks and opens should provide a "field" of either <code>clicks.campaign_identifier</code> or <code>opens.campaign_identifier</code>.\n  The condition value should be a string containing the id of a completed campaign.\n</p>\n\n<p>\n  Search conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n  The first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".\n</p>',
      operationId: 'POST_contactdb-recipients-search',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    recipient_count: 65190677,
                    recipients: [
                      {
                        created_at: -27901208,
                        email: 'ut magna quis ipsum',
                        id: 'fugiat ad adipisicing ullamco',
                        last_emailed: 21626657,
                      },
                      {
                        created_at: 17466400,
                        email: 'sunt irure',
                        first_name: 'est',
                        id: 'et',
                        last_clicked: -23135244,
                        last_opened: -44593357,
                      },
                      {
                        created_at: -34495329,
                        email: 'reprehenderit incididunt velit Lorem esse',
                        id: 'esse Ut ad dolore',
                        last_clicked: 10164083,
                        last_opened: 34443062,
                      },
                      {
                        created_at: -37030673,
                        email: 'amet deserunt fugiat voluptate',
                        id: 'et exercitation commodo id laborum',
                        last_clicked: -10497425,
                      },
                      {
                        created_at: 3658435,
                        custom_fields: [
                          {
                            id: -5765608,
                            name: 'proident pariatur',
                            type: 'dolore ut',
                            value: 'do in magna mollit',
                          },
                          {
                            id: -31131201,
                            name: 'laborum mollit',
                            type: 'veniam',
                            value: 84434696,
                          },
                        ],
                        email: 'labore veniam',
                        first_name: 'Ut cupidatat nulla deserunt adipisicing',
                        id: 'ad pariatur esse',
                        last_clicked: -52862671,
                        last_opened: -84227501,
                        updated_at: -56455352,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    recipient_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    recipients: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          created_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          custom_fields: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                name: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Number.check(Schema.isInt()),
                                    Schema.String,
                                  ]),
                                ),
                              }),
                            ),
                          ),
                          email: Schema.optionalKey(Schema.String),
                          first_name: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.String),
                          last_clicked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          last_emailed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          last_opened: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          updated_at: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': { description: '' },
      },
      security: [{ Authorization: [] }],
      summary: 'Search recipients',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conditions: Schema.Array(Schema.Unknown),
          list_id: Schema.Number.check(Schema.isInt32()),
        }).annotate({
          jsonSchemaExamples: [
            {
              conditions: [
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
                { and_or: '', field: 'birthday', operator: 'eq', value: '01/12/1985' },
              ],
              list_id: -27497588,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a single recipient by ID from your contact database.**',
      operationId: 'GET_contactdb-recipients-recipient_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactdbRecipientSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '"recipient_id" : "Returned if recipient_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '"recipient_id" : "Returned if record for recipient id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a single recipient',
      tags: ['Contacts API - Recipients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recipient_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/recipients/:recipient_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a single recipient with the given ID from your contact database.**\n\n> Use this to permanently delete your recipients from all of your contact lists and all segments if required by applicable law.',
      operationId: 'DELETE_contactdb-recipients-recipient_id',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ field: null, message: 'recipient not found' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"recipient_id" : "Returned if recipient_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'recipient_id is not valid' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"recipient_id" : "Returned if record for recipient id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a Recipient',
      tags: ['Contacts API - Recipients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recipient_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/recipients/:recipient_id/lists',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the lists that a given recipient belongs to.**\n\nEach recipient can be on many lists. This endpoint gives you all of the lists that any one recipient has been added to.',
      operationId: 'GET_contactdb-recipients-recipient_id-lists',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { lists: [{ id: 1234, name: 'Example list', recipient_count: 42 }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ lists: Schema.optionalKey(Schema.Array(ContactdbListSchema)) }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'recipient ID is invalid' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"recipient_id" : "Returned if recipient_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'recipient id not found' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"recipient_id" : "Returned if record for the recipient id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve the lists that a recipient is on',
      tags: ['Contacts API - Recipients'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ recipient_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/reserved_fields',
    describeRoute({
      description:
        "**This endpoint allows you to list all fields that are reserved and can't be used for custom field names.**",
      operationId: 'GET_contactdb-reserved_fields',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reserved_fields: [
                      { name: 'first_name', type: 'text' },
                      { name: 'last_name', type: 'text' },
                      { name: 'email', type: 'text' },
                      { name: 'created_at', type: 'date' },
                      { name: 'updated_at', type: 'date' },
                      { name: 'last_emailed', type: 'date' },
                      { name: 'last_clicked', type: 'date' },
                      { name: 'last_opened', type: 'date' },
                      { name: 'lists', type: 'set' },
                      { name: 'campaigns', type: 'set' },
                      { name: 'my_custom_field', type: 'text' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reserved_fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          type: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve reserved fields',
      tags: ['Contacts API - Custom Fields'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments',
    describeRoute({
      description: '**This endpoint allows you to retrieve all of your segments.**',
      operationId: 'GET_contactdb-segments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    segments: [
                      {
                        conditions: [{ field: 'age', operator: 'lt', value: '25' }],
                        id: 1234,
                        name: 'Age segments < 25',
                        recipient_count: 8,
                      },
                      {
                        conditions: [{ field: 'email', operator: 'contains', value: '@gmail.com' }],
                        id: 2345,
                        name: 'email address - gmail',
                        recipient_count: 0,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ segments: Schema.Array(ContactdbSegmentsSchema) }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all segments',
      tags: ['Contacts API - Segments'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contactdb/segments',
    describeRoute({
      description:
        '**This endpoint allows you to create a new segment.**\n\n\n  Valid operators for create and update depend on the type of the field for which you are searching.\n\n**Dates**\n- "eq", "ne", "lt" (before), "gt" (after)\n    - You may use MM/DD/YYYY for day granularity or an epoch for second granularity.\n- "empty", "not_empty"\n- "is within"\n    - You may use an [ISO 8601 date format](https://en.wikipedia.org/wiki/ISO_8601) or the # of days.\n\n**Text**\n- "contains"\n- "eq" (is/equals - matches the full field)\n- "ne" (is not/not equals - matches any field where the entire field is not the condition value)\n- "empty"\n- "not_empty"\n\n**Numbers**\n- "eq" (is/equals)\n- "lt" (is less than)\n- "gt" (is greater than)\n- "empty"\n- "not_empty"\n\n**Email Clicks and Opens**\n- "eq" (opened)\n- "ne" (not opened)\n\nAll field values must be a string.\n\n\nConditions using "eq" or "ne" for email clicks and opens should provide a "field" of either `clicks.campaign_identifier` or `opens.campaign_identifier`.\nThe condition value should be a string containing the id of a completed campaign.\n\n\nThe conditions list may contain multiple conditions, joined by an "and" or "or" in the "and_or" field.\n\nThe first condition in the conditions list must have an empty "and_or", and subsequent conditions must all specify an "and_or".',
      operationId: 'POST_contactdb-segments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    conditions: [
                      { and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' },
                      { and_or: 'and', field: 'last_clicked', operator: 'gt', value: '01/02/2015' },
                      {
                        and_or: 'or',
                        field: 'clicks.campaign_identifier',
                        operator: 'eq',
                        value: '513',
                      },
                    ],
                    id: 1,
                    list_id: 4,
                    name: 'Last Name Miller',
                    recipient_count: 0,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbSegmentsWithIdSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { message: 'request body is not valid json' },
                      {
                        message: 'invalid value is passed into one of the request body parameters',
                      },
                      {
                        field: 'field',
                        message: 'field and set value is not passed into the request body',
                      },
                      {
                        field: 'value',
                        message: 'value and set value is not passed into the request body',
                      },
                      {
                        field: 'operator',
                        message: 'operator and set value is not passed into the request body',
                      },
                      {
                        field: 'and_or',
                        message:
                          'and_or is not set on more than one condition and less than all conditions',
                      },
                      { field: 'and_or', message: 'and_or is set on all conditions' },
                      { field: 'and_or', message: 'and_or is set on the only condition passed' },
                      {
                        field: 'and_or',
                        message: 'and_or and set value is not passed into the request body',
                      },
                      { field: 'list_id', message: 'the list_id is not valid' },
                      { field: 'name', message: 'the name is not valid' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"name" : "Returned if the name is not valid"\n"list_id" : "Returned if the list_id is not valid"\n"and_or" : "Returned if and_or and set value is not passed into the request body"\n"and_or" : "Returned if and_or is set on the only condition passed"\n"and_or" : "Returned if and_or is set on all conditions"\n"and_or" : "Returned if and_or is not set on more than one condition and less than all conditions"\n"operator" : "Returned if operator and set value is not passed into the request body"\n"value" : "Returned if value and set value is not passed into the request body"\n"field" : "Returned if field and set value is not passed into the request body"\n"" : "Returned if request body is not valid json"\n"" : "Returned if invalid value is passed into one of the request body parameters"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Create a Segment',
      tags: ['Contacts API - Segments'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactdbSegmentsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id',
    describeRoute({
      description: '**This endpoint allows you to retrieve a single segment with the given ID.**',
      operationId: 'GET_contactdb-segments-segment_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    conditions: [
                      { and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' },
                    ],
                    id: 1,
                    list_id: 4,
                    name: 'Last Name Miller',
                    recipient_count: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbSegmentsSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: { value: { errors: [{ message: 'if segment_id is not valid' }] } },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"segment_id" : "Returned if segment_id is not valid"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: { response: { value: { errors: [{ message: 'segment_id not found' }] } } },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"segment_id" : "Returned if segment_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a segment',
      tags: ['Contacts API - Segments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contactdb/segments/:segment_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a segment from your recipients database.**\n\nYou also have the option to delete all the contacts from your Marketing Campaigns recipient database who were in this segment.',
      operationId: 'DELETE_contactdb-segments-segment_id',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'segment_id', message: 'Returned if segment_id is not valid' },
                      {
                        field: 'delete_contacts',
                        message: 'Returned if delete_contacts is not a valid boolean',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description:
            '"segment_id" : "Returned if segment_id is not valid"\n"delete_contacts" : "Returned if delete_contacts is not a valid boolean"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [{ field: 'segment_id', message: 'segment_id does not exist' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '"segment_id" : "Returned if segment_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a segment',
      tags: ['Contacts API - Segments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_contacts: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contactdb/segments/:segment_id',
    describeRoute({
      description: '**This endpoint allows you to update a segment.**',
      operationId: 'PATCH_contactdb-segments-segment_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    conditions: [
                      { and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' },
                    ],
                    id: 5,
                    list_id: 5,
                    name: 'The Millers',
                    recipient_count: 1,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ContactdbSegmentsSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { message: 'request body is not valid json' },
                      {
                        message: 'invalid value is passed into one of the request body parameters',
                      },
                      { message: 'segment id is not valid', segment_id: 'segment_id' },
                      {
                        field: 'field',
                        message: 'field and set value is not passed into the request body',
                      },
                      {
                        field: 'value',
                        message: 'value and set value is not passed into the request body',
                      },
                      {
                        field: 'operator',
                        message: 'operator and set value is not passed into the request body',
                      },
                      {
                        field: 'and_or',
                        message:
                          'and_or is not set on more than one condition and less than all conditions',
                      },
                      { field: 'and_or', message: 'and_or is set on all conditions' },
                      { field: 'and_or', message: 'and_or is set on the only condition passed' },
                      {
                        field: 'and_or',
                        message: 'and_or and set value is not passed into the request body',
                      },
                      { field: 'list_id', message: 'the list_id is not valid' },
                      { field: 'name', message: 'the name is not valid' },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update a segment',
      tags: ['Contacts API - Segments'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conditions: Schema.optionalKey(
            Schema.Array(ContactdbSegmentsConditionsSchema).annotate({
              description: 'The conditions by which this segment should be created.',
            }),
          ),
          list_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The list ID you would like this segment to be built from.',
            }),
          ),
          name: Schema.String,
        }).annotate({
          jsonSchemaExamples: [
            {
              conditions: [{ and_or: '', field: 'last_name', operator: 'eq', value: 'Miller' }],
              list_id: 5,
              name: 'The Millers',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/segments/:segment_id/recipients',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of the recipients in a segment with the given ID.**',
      operationId: 'GET_contactdb-segments-segment_id-recipients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    recipients: [
                      {
                        created_at: 1422313607,
                        custom_fields: [{ id: 23, name: 'pet', type: 'text', value: 'Indiana' }],
                        email: 'jones@example.com',
                        first_name: null,
                        id: 'YUBh',
                        last_clicked: null,
                        last_emailed: null,
                        last_name: 'Jones',
                        last_opened: null,
                        updated_at: 1422313790,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ recipients: Schema.Array(ContactdbRecipientSchema) }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '"page" : "Returned if page is not a valid integer"\n"page" : "Returned if page is less than 1"\n"page_size" : "Returned if page_size is not a valid integer"',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '"segment_id" : "Returned if segment_id is not valid"\n"segment_id" : "Returned if segment_id does not exist"',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve recipients on a segment',
      tags: ['Contacts API - Segments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contactdb/status',
    describeRoute({
      description:
        '**This endpoint allows you to check the upload status of a Marketing Campaigns recipient.**',
      operationId: 'GET_contactdb-status',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    status: [
                      { id: 'worker_delay', value: 'delayed' },
                      { id: 'worker_delay_seconds', value: '75.0' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.Array(
                      Schema.Struct({
                        '': Schema.optionalKey(Schema.String),
                        id: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('')),
                        ).annotate({
                          description:
                            'Valid values are "worker_delay" and "worker_delay_seconds" (the second value appears only if "worker_delay" has a value of "delayed").',
                        }),
                        value: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('')),
                        ).annotate({
                          description:
                            'Valid values for the ID "worker_delay" are "OK" or "Delayed". Valid values for the ID "worker_delay_seconds" is the time of delay to upload.',
                        }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Get Recipient Upload Status',
      tags: ['Contacts API - Recipients'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
