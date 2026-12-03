import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(FieldsSchema)) }),
                ),
              ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(FieldsSchema)) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(FieldsSchema) }),
                ),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            field: Schema.String.annotate({
              description: 'Unique name of the field. Field name is unique within the collection.',
              jsonSchemaExamples: ['id'],
            }),
            type: Schema.String.annotate({
              description: 'Directus specific data type. Used to cast values in the API.',
              jsonSchemaExamples: ['integer'],
            }),
            schema: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the field.',
                    jsonSchemaExamples: ['title'],
                  }),
                ),
                table: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The collection of the field.',
                    jsonSchemaExamples: ['posts'],
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The type of the field.',
                    jsonSchemaExamples: ['string'],
                  }),
                ),
                default_value: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The default value of the field.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                max_length: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'The max length of the field.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                is_nullable: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'If the field is nullable.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                is_primary_key: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'If the field is primary key.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                has_auto_increment: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'If the field has auto increment.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                foreign_key_column: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Related column from the foreign key constraint.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                foreign_key_table: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Related table from the foreign key constraint.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                comment: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Comment as saved in the database.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                schema: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Database schema (pg only).',
                    jsonSchemaExamples: ['public'],
                  }),
                ),
                foreign_key_schema: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Related schema from the foreign key constraint (pg only).',
                    jsonSchemaExamples: [null],
                  }),
                ),
              }).annotate({ description: 'The schema info.' }),
            ),
            meta: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Unique identifier for the field in the `directus_fields` collection.',
                      jsonSchemaExamples: [3],
                    }),
                  ),
                  collection: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Unique name of the collection this field is in.',
                      jsonSchemaExamples: ['posts'],
                    }),
                  ),
                  field: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Unique name of the field. Field name is unique within the collection.',
                      jsonSchemaExamples: ['title'],
                    }),
                  ),
                  special: Schema.optionalKey(
                    Schema.NullOr(Schema.Array(Schema.String)).annotate({
                      description: 'Transformation flag for field',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  'system-interface': Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'What interface is used in the admin app to edit the value for this field.',
                      jsonSchemaExamples: ['primary-key'],
                    }),
                  ),
                  options: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description:
                        "Options for the interface that's used. This format is based on the individual interface.",
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  display: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'What display is used in the admin app to display the value for this field.',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  display_options: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description:
                        "Options for the display that's used. This format is based on the individual display.",
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  locked: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  readonly: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Prevents the user from editing the value in the field.',
                      jsonSchemaExamples: [false],
                    }),
                  ),
                  hidden: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'If this field should be hidden.',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  sort: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Sort order of this field on the edit page of the admin app.',
                      jsonSchemaExamples: [1],
                    }),
                  ),
                  width: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Literals(['half', 'half-left', 'half-right', 'full', 'fill']),
                    ).annotate({
                      description: 'Width of the field on the edit form.',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  group: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'What field group this field is part of.',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  translation: Schema.optionalKey(
                    Schema.NullOr(Schema.Struct({})).annotate({
                      description:
                        'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                      jsonSchemaExamples: [null],
                    }),
                  ),
                  note: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                      jsonSchemaExamples: [''],
                    }),
                  ),
                }),
              ).annotate({ description: 'The meta info.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['datatype', 'length'].every((key) => key in input))),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(FieldsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(FieldsSchema) }),
                ),
              ),
            },
          },
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Fields'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique name of the field. Field name is unique within the collection.',
              jsonSchemaExamples: ['id'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Directus specific data type. Used to cast values in the API.',
              jsonSchemaExamples: ['integer'],
            }),
          ),
          schema: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the field.',
                  jsonSchemaExamples: ['title'],
                }),
              ),
              table: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The collection of the field.',
                  jsonSchemaExamples: ['posts'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The type of the field.',
                  jsonSchemaExamples: ['string'],
                }),
              ),
              default_value: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The default value of the field.',
                  jsonSchemaExamples: [null],
                }),
              ),
              max_length: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'The max length of the field.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_nullable: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If the field is nullable.',
                  jsonSchemaExamples: [false],
                }),
              ),
              is_primary_key: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If the field is primary key.',
                  jsonSchemaExamples: [false],
                }),
              ),
              has_auto_increment: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If the field has auto increment.',
                  jsonSchemaExamples: [false],
                }),
              ),
              foreign_key_column: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Related column from the foreign key constraint.',
                  jsonSchemaExamples: [null],
                }),
              ),
              foreign_key_table: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Related table from the foreign key constraint.',
                  jsonSchemaExamples: [null],
                }),
              ),
              comment: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Comment as saved in the database.',
                  jsonSchemaExamples: [null],
                }),
              ),
              schema: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Database schema (pg only).',
                  jsonSchemaExamples: ['public'],
                }),
              ),
              foreign_key_schema: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Related schema from the foreign key constraint (pg only).',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ description: 'The schema info.' }),
          ),
          meta: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Unique identifier for the field in the `directus_fields` collection.',
                    jsonSchemaExamples: [3],
                  }),
                ),
                collection: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Unique name of the collection this field is in.',
                    jsonSchemaExamples: ['posts'],
                  }),
                ),
                field: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unique name of the field. Field name is unique within the collection.',
                    jsonSchemaExamples: ['title'],
                  }),
                ),
                special: Schema.optionalKey(
                  Schema.NullOr(Schema.Array(Schema.String)).annotate({
                    description: 'Transformation flag for field',
                    jsonSchemaExamples: [null],
                  }),
                ),
                'system-interface': Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'What interface is used in the admin app to edit the value for this field.',
                    jsonSchemaExamples: ['primary-key'],
                  }),
                ),
                options: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description:
                      "Options for the interface that's used. This format is based on the individual interface.",
                    jsonSchemaExamples: [null],
                  }),
                ),
                display: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'What display is used in the admin app to display the value for this field.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                display_options: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description:
                      "Options for the display that's used. This format is based on the individual display.",
                    jsonSchemaExamples: [null],
                  }),
                ),
                locked: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                readonly: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Prevents the user from editing the value in the field.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                hidden: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'If this field should be hidden.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                sort: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Sort order of this field on the edit page of the admin app.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Literals(['half', 'half-left', 'half-right', 'full', 'fill']),
                  ).annotate({
                    description: 'Width of the field on the edit form.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                group: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'What field group this field is part of.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                translation: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description:
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                note: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                    jsonSchemaExamples: [''],
                  }),
                ),
              }),
            ).annotate({ description: 'The meta info.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
