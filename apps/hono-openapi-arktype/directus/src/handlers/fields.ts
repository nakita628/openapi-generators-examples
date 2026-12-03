import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { FieldsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const fieldsHandler = new Hono()
  .get(
    '/fields',
    describeRoute({
      summary: 'List All Fields',
      description: 'Returns a list of the fields available in the project.',
      operationId: 'getFields',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(FieldsSchema).array() })) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fields/:collection',
    describeRoute({
      summary: 'List Fields in Collection',
      description: 'Returns a list of the fields available in the given collection.',
      operationId: 'getCollectionFields',
      responses: {
        '200': {
          description: 'Successful request',
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(FieldsSchema).array() })) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', type({ collection: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fields/:collection',
    describeRoute({
      summary: 'Create Field in Collection',
      description: 'Create a new field in a given collection.',
      operationId: 'createField',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'data?': FieldsSchema })) } },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', type({ collection: 'string' })),
    validator(
      'json',
      type({
        field: type('string').describe(
          'Unique name of the field. Field name is unique within the collection.',
        ),
        type: type('string').describe(
          'Directus specific data type. Used to cast values in the API.',
        ),
        'schema?': type({
          'name?': type('string').describe('The name of the field.'),
          'table?': type('string').describe('The collection of the field.'),
          'type?': type('string').describe('The type of the field.'),
          'default_value?': type('string | null').describe('The default value of the field.'),
          'max_length?': type('number.integer | null').describe('The max length of the field.'),
          'is_nullable?': type('boolean').describe('If the field is nullable.'),
          'is_primary_key?': type('boolean').describe('If the field is primary key.'),
          'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
          'foreign_key_column?': type('string | null').describe(
            'Related column from the foreign key constraint.',
          ),
          'foreign_key_table?': type('string | null').describe(
            'Related table from the foreign key constraint.',
          ),
          'comment?': type('string | null').describe('Comment as saved in the database.'),
          'schema?': type('string').describe('Database schema (pg only).'),
          'foreign_key_schema?': type('string | null').describe(
            'Related schema from the foreign key constraint (pg only).',
          ),
        }).describe('The schema info.'),
        'meta?': type(
          type({
            'id?': type('number.integer').describe(
              'Unique identifier for the field in the `directus_fields` collection.',
            ),
            'collection?': type('string').describe(
              'Unique name of the collection this field is in.',
            ),
            'field?': type('string').describe(
              'Unique name of the field. Field name is unique within the collection.',
            ),
            'special?': type('string[] | null').describe('Transformation flag for field'),
            'system-interface?': type('string | null').describe(
              'What interface is used in the admin app to edit the value for this field.',
            ),
            'options?': type(type({}))
              .or('null')
              .describe(
                "Options for the interface that's used. This format is based on the individual interface.",
              ),
            'display?': type('string | null').describe(
              'What display is used in the admin app to display the value for this field.',
            ),
            'display_options?': type(type({}))
              .or('null')
              .describe(
                "Options for the display that's used. This format is based on the individual display.",
              ),
            'locked?': type('boolean').describe(
              'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
            ),
            'readonly?': type('boolean').describe(
              'Prevents the user from editing the value in the field.',
            ),
            'hidden?': type('boolean').describe('If this field should be hidden.'),
            'sort?': type('number.integer | null').describe(
              'Sort order of this field on the edit page of the admin app.',
            ),
            'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
              'Width of the field on the edit form.',
            ),
            'group?': type('number.integer | null').describe(
              'What field group this field is part of.',
            ),
            'translation?': type(type({}))
              .or('null')
              .describe(
                'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
              ),
            'note?': type('string | null').describe(
              'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
            ),
          }),
        )
          .or('null')
          .describe('The meta info.'),
        datatype: 'unknown',
        length: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fields/:collection/:id',
    describeRoute({
      summary: 'Retrieve a Field',
      description: 'Retrieves the details of a single field in a given collection.',
      operationId: 'getCollectionField',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': FieldsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', type({ collection: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fields/:collection/:id',
    describeRoute({
      summary: 'Delete a Field',
      description: 'Delete an existing field.',
      operationId: 'deleteField',
      responses: {
        '200': { description: 'Successful request' },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', type({ collection: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fields/:collection/:id',
    describeRoute({
      summary: 'Update a Field',
      description: 'Update an existing field.',
      operationId: 'updateField',
      responses: {
        '200': {
          description: 'Successful request',
          content: { 'application/json': { schema: resolver(type({ 'data?': FieldsSchema })) } },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', type({ collection: 'string', id: 'string' })),
    validator(
      'json',
      type({
        'field?': type('string').describe(
          'Unique name of the field. Field name is unique within the collection.',
        ),
        'type?': type('string').describe(
          'Directus specific data type. Used to cast values in the API.',
        ),
        'schema?': type({
          'name?': type('string').describe('The name of the field.'),
          'table?': type('string').describe('The collection of the field.'),
          'type?': type('string').describe('The type of the field.'),
          'default_value?': type('string | null').describe('The default value of the field.'),
          'max_length?': type('number.integer | null').describe('The max length of the field.'),
          'is_nullable?': type('boolean').describe('If the field is nullable.'),
          'is_primary_key?': type('boolean').describe('If the field is primary key.'),
          'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
          'foreign_key_column?': type('string | null').describe(
            'Related column from the foreign key constraint.',
          ),
          'foreign_key_table?': type('string | null').describe(
            'Related table from the foreign key constraint.',
          ),
          'comment?': type('string | null').describe('Comment as saved in the database.'),
          'schema?': type('string').describe('Database schema (pg only).'),
          'foreign_key_schema?': type('string | null').describe(
            'Related schema from the foreign key constraint (pg only).',
          ),
        }).describe('The schema info.'),
        'meta?': type(
          type({
            'id?': type('number.integer').describe(
              'Unique identifier for the field in the `directus_fields` collection.',
            ),
            'collection?': type('string').describe(
              'Unique name of the collection this field is in.',
            ),
            'field?': type('string').describe(
              'Unique name of the field. Field name is unique within the collection.',
            ),
            'special?': type('string[] | null').describe('Transformation flag for field'),
            'system-interface?': type('string | null').describe(
              'What interface is used in the admin app to edit the value for this field.',
            ),
            'options?': type(type({}))
              .or('null')
              .describe(
                "Options for the interface that's used. This format is based on the individual interface.",
              ),
            'display?': type('string | null').describe(
              'What display is used in the admin app to display the value for this field.',
            ),
            'display_options?': type(type({}))
              .or('null')
              .describe(
                "Options for the display that's used. This format is based on the individual display.",
              ),
            'locked?': type('boolean').describe(
              'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
            ),
            'readonly?': type('boolean').describe(
              'Prevents the user from editing the value in the field.',
            ),
            'hidden?': type('boolean').describe('If this field should be hidden.'),
            'sort?': type('number.integer | null').describe(
              'Sort order of this field on the edit page of the admin app.',
            ),
            'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
              'Width of the field on the edit form.',
            ),
            'group?': type('number.integer | null').describe(
              'What field group this field is part of.',
            ),
            'translation?': type(type({}))
              .or('null')
              .describe(
                'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
              ),
            'note?': type('string | null').describe(
              'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
            ),
          }),
        )
          .or('null')
          .describe('The meta info.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
