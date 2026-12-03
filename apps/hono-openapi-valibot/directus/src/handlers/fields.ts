import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(FieldsSchema) }))),
            },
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(FieldsSchema) }))),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', v.object({ collection: v.string() })),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: FieldsSchema }))) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', v.object({ collection: v.string() })),
    validator(
      'json',
      v.pipe(
        v.looseObject({
          field: v.pipe(
            v.string(),
            v.description('Unique name of the field. Field name is unique within the collection.'),
            v.metadata({ examples: ['id'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Directus specific data type. Used to cast values in the API.'),
            v.metadata({ examples: ['integer'] }),
          ),
          schema: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the field.'),
                    v.metadata({ examples: ['title'] }),
                  ),
                  table: v.pipe(
                    v.string(),
                    v.description('The collection of the field.'),
                    v.metadata({ examples: ['posts'] }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type of the field.'),
                    v.metadata({ examples: ['string'] }),
                  ),
                  default_value: v.pipe(
                    v.nullable(v.string()),
                    v.description('The default value of the field.'),
                    v.metadata({ examples: [null] }),
                  ),
                  max_length: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('The max length of the field.'),
                    v.metadata({ examples: [null] }),
                  ),
                  is_nullable: v.pipe(
                    v.boolean(),
                    v.description('If the field is nullable.'),
                    v.metadata({ examples: [false] }),
                  ),
                  is_primary_key: v.pipe(
                    v.boolean(),
                    v.description('If the field is primary key.'),
                    v.metadata({ examples: [false] }),
                  ),
                  has_auto_increment: v.pipe(
                    v.boolean(),
                    v.description('If the field has auto increment.'),
                    v.metadata({ examples: [false] }),
                  ),
                  foreign_key_column: v.pipe(
                    v.nullable(v.string()),
                    v.description('Related column from the foreign key constraint.'),
                    v.metadata({ examples: [null] }),
                  ),
                  foreign_key_table: v.pipe(
                    v.nullable(v.string()),
                    v.description('Related table from the foreign key constraint.'),
                    v.metadata({ examples: [null] }),
                  ),
                  comment: v.pipe(
                    v.nullable(v.string()),
                    v.description('Comment as saved in the database.'),
                    v.metadata({ examples: [null] }),
                  ),
                  schema: v.pipe(
                    v.string(),
                    v.description('Database schema (pg only).'),
                    v.metadata({ examples: ['public'] }),
                  ),
                  foreign_key_schema: v.pipe(
                    v.nullable(v.string()),
                    v.description('Related schema from the foreign key constraint (pg only).'),
                    v.metadata({ examples: [null] }),
                  ),
                }),
              ),
              v.description('The schema info.'),
            ),
          ),
          meta: v.optional(
            v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Unique identifier for the field in the `directus_fields` collection.',
                      ),
                      v.metadata({ examples: [3] }),
                    ),
                    collection: v.pipe(
                      v.string(),
                      v.description('Unique name of the collection this field is in.'),
                      v.metadata({ examples: ['posts'] }),
                    ),
                    field: v.pipe(
                      v.string(),
                      v.description(
                        'Unique name of the field. Field name is unique within the collection.',
                      ),
                      v.metadata({ examples: ['title'] }),
                    ),
                    special: v.pipe(
                      v.nullable(v.array(v.string())),
                      v.description('Transformation flag for field'),
                      v.metadata({ examples: [null] }),
                    ),
                    'system-interface': v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'What interface is used in the admin app to edit the value for this field.',
                      ),
                      v.metadata({ examples: ['primary-key'] }),
                    ),
                    options: v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        "Options for the interface that's used. This format is based on the individual interface.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    display: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'What display is used in the admin app to display the value for this field.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    display_options: v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        "Options for the display that's used. This format is based on the individual display.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    locked: v.pipe(
                      v.boolean(),
                      v.description(
                        'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    readonly: v.pipe(
                      v.boolean(),
                      v.description('Prevents the user from editing the value in the field.'),
                      v.metadata({ examples: [false] }),
                    ),
                    hidden: v.pipe(
                      v.boolean(),
                      v.description('If this field should be hidden.'),
                      v.metadata({ examples: [true] }),
                    ),
                    sort: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Sort order of this field on the edit page of the admin app.'),
                      v.metadata({ examples: [1] }),
                    ),
                    width: v.pipe(
                      v.nullable(v.picklist(['half', 'half-left', 'half-right', 'full', 'fill'])),
                      v.description('Width of the field on the edit form.'),
                      v.metadata({ examples: [null] }),
                    ),
                    group: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('What field group this field is part of.'),
                      v.metadata({ examples: [null] }),
                    ),
                    translation: v.pipe(
                      v.nullable(v.object({})),
                      v.description(
                        'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    note: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                      ),
                      v.metadata({ examples: [''] }),
                    ),
                  }),
                ),
              ),
              v.description('The meta info.'),
            ),
          ),
        }),
        v.check((input) => ['datatype', 'length'].every((key) => key in input)),
      ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: FieldsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', v.object({ collection: v.string(), id: v.string() })),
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
    validator('param', v.object({ collection: v.string(), id: v.string() })),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: FieldsSchema }))) },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', v.object({ collection: v.string(), id: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          field: v.pipe(
            v.string(),
            v.description('Unique name of the field. Field name is unique within the collection.'),
            v.metadata({ examples: ['id'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Directus specific data type. Used to cast values in the API.'),
            v.metadata({ examples: ['integer'] }),
          ),
          schema: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the field.'),
                  v.metadata({ examples: ['title'] }),
                ),
                table: v.pipe(
                  v.string(),
                  v.description('The collection of the field.'),
                  v.metadata({ examples: ['posts'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of the field.'),
                  v.metadata({ examples: ['string'] }),
                ),
                default_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('The default value of the field.'),
                  v.metadata({ examples: [null] }),
                ),
                max_length: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('The max length of the field.'),
                  v.metadata({ examples: [null] }),
                ),
                is_nullable: v.pipe(
                  v.boolean(),
                  v.description('If the field is nullable.'),
                  v.metadata({ examples: [false] }),
                ),
                is_primary_key: v.pipe(
                  v.boolean(),
                  v.description('If the field is primary key.'),
                  v.metadata({ examples: [false] }),
                ),
                has_auto_increment: v.pipe(
                  v.boolean(),
                  v.description('If the field has auto increment.'),
                  v.metadata({ examples: [false] }),
                ),
                foreign_key_column: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related column from the foreign key constraint.'),
                  v.metadata({ examples: [null] }),
                ),
                foreign_key_table: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related table from the foreign key constraint.'),
                  v.metadata({ examples: [null] }),
                ),
                comment: v.pipe(
                  v.nullable(v.string()),
                  v.description('Comment as saved in the database.'),
                  v.metadata({ examples: [null] }),
                ),
                schema: v.pipe(
                  v.string(),
                  v.description('Database schema (pg only).'),
                  v.metadata({ examples: ['public'] }),
                ),
                foreign_key_schema: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related schema from the foreign key constraint (pg only).'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('The schema info.'),
          ),
          meta: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Unique identifier for the field in the `directus_fields` collection.',
                    ),
                    v.metadata({ examples: [3] }),
                  ),
                  collection: v.pipe(
                    v.string(),
                    v.description('Unique name of the collection this field is in.'),
                    v.metadata({ examples: ['posts'] }),
                  ),
                  field: v.pipe(
                    v.string(),
                    v.description(
                      'Unique name of the field. Field name is unique within the collection.',
                    ),
                    v.metadata({ examples: ['title'] }),
                  ),
                  special: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description('Transformation flag for field'),
                    v.metadata({ examples: [null] }),
                  ),
                  'system-interface': v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'What interface is used in the admin app to edit the value for this field.',
                    ),
                    v.metadata({ examples: ['primary-key'] }),
                  ),
                  options: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      "Options for the interface that's used. This format is based on the individual interface.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  display: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'What display is used in the admin app to display the value for this field.',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  display_options: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      "Options for the display that's used. This format is based on the individual display.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  locked: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  readonly: v.pipe(
                    v.boolean(),
                    v.description('Prevents the user from editing the value in the field.'),
                    v.metadata({ examples: [false] }),
                  ),
                  hidden: v.pipe(
                    v.boolean(),
                    v.description('If this field should be hidden.'),
                    v.metadata({ examples: [true] }),
                  ),
                  sort: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Sort order of this field on the edit page of the admin app.'),
                    v.metadata({ examples: [1] }),
                  ),
                  width: v.pipe(
                    v.nullable(v.picklist(['half', 'half-left', 'half-right', 'full', 'fill'])),
                    v.description('Width of the field on the edit form.'),
                    v.metadata({ examples: [null] }),
                  ),
                  group: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('What field group this field is part of.'),
                    v.metadata({ examples: [null] }),
                  ),
                  translation: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  note: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                    ),
                    v.metadata({ examples: [''] }),
                  ),
                }),
              ),
            ),
            v.description('The meta info.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
