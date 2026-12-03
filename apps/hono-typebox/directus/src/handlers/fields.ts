import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const fieldsHandler = new Hono()
  .get('/fields', (c) => { throw new Error('Not implemented') })
  .get(
    '/fields/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fields/:collection',
    tbValidator('param', Type.Object({ collection: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        field: Type.String({
          description: 'Unique name of the field. Field name is unique within the collection.',
          examples: ['id'],
        }),
        type: Type.String({
          description: 'Directus specific data type. Used to cast values in the API.',
          examples: ['integer'],
        }),
        schema: Type.Optional(
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ description: 'The name of the field.', examples: ['title'] }),
              ),
              table: Type.Optional(
                Type.String({ description: 'The collection of the field.', examples: ['posts'] }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The type of the field.', examples: ['string'] }),
              ),
              default_value: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The default value of the field.', examples: [null] }),
                  Type.Null(),
                ]),
              ),
              max_length: Type.Optional(
                Type.Union([
                  Type.Integer({ description: 'The max length of the field.', examples: [null] }),
                  Type.Null(),
                ]),
              ),
              is_nullable: Type.Optional(
                Type.Boolean({ description: 'If the field is nullable.', examples: [false] }),
              ),
              is_primary_key: Type.Optional(
                Type.Boolean({ description: 'If the field is primary key.', examples: [false] }),
              ),
              has_auto_increment: Type.Optional(
                Type.Boolean({
                  description: 'If the field has auto increment.',
                  examples: [false],
                }),
              ),
              foreign_key_column: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Related column from the foreign key constraint.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              foreign_key_table: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Related table from the foreign key constraint.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              comment: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Comment as saved in the database.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              schema: Type.Optional(
                Type.String({ description: 'Database schema (pg only).', examples: ['public'] }),
              ),
              foreign_key_schema: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Related schema from the foreign key constraint (pg only).',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'The schema info.' },
          ),
        ),
        meta: Type.Optional(
          Type.Union([
            Type.Object(
              {
                id: Type.Optional(
                  Type.Integer({
                    description:
                      'Unique identifier for the field in the `directus_fields` collection.',
                    examples: [3],
                  }),
                ),
                collection: Type.Optional(
                  Type.String({
                    description: 'Unique name of the collection this field is in.',
                    examples: ['posts'],
                  }),
                ),
                field: Type.Optional(
                  Type.String({
                    description:
                      'Unique name of the field. Field name is unique within the collection.',
                    examples: ['title'],
                  }),
                ),
                special: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description: 'Transformation flag for field',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                'system-interface': Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'What interface is used in the admin app to edit the value for this field.',
                      examples: ['primary-key'],
                    }),
                    Type.Null(),
                  ]),
                ),
                options: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          "Options for the interface that's used. This format is based on the individual interface.",
                        examples: [null],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                display: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'What display is used in the admin app to display the value for this field.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                display_options: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          "Options for the display that's used. This format is based on the individual display.",
                        examples: [null],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                locked: Type.Optional(
                  Type.Boolean({
                    description:
                      'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                    examples: [true],
                  }),
                ),
                readonly: Type.Optional(
                  Type.Boolean({
                    description: 'Prevents the user from editing the value in the field.',
                    examples: [false],
                  }),
                ),
                hidden: Type.Optional(
                  Type.Boolean({
                    description: 'If this field should be hidden.',
                    examples: [true],
                  }),
                ),
                sort: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description: 'Sort order of this field on the edit page of the admin app.',
                      examples: [1],
                    }),
                    Type.Null(),
                  ]),
                ),
                width: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('half'),
                        Type.Literal('half-left'),
                        Type.Literal('half-right'),
                        Type.Literal('full'),
                        Type.Literal('fill'),
                      ],
                      { description: 'Width of the field on the edit form.', examples: [null] },
                    ),
                    Type.Null(),
                  ]),
                ),
                group: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description: 'What field group this field is part of.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                translation: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                        examples: [null],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                note: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                      examples: [''],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'The meta info.' },
            ),
            Type.Null(),
          ]),
        ),
        datatype: Type.Unknown(),
        length: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fields/:collection/:id',
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fields/:collection/:id',
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/fields/:collection/:id',
    tbValidator('param', Type.Object({ collection: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        field: Type.Optional(
          Type.String({
            description: 'Unique name of the field. Field name is unique within the collection.',
            examples: ['id'],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description: 'Directus specific data type. Used to cast values in the API.',
            examples: ['integer'],
          }),
        ),
        schema: Type.Optional(
          Type.Object(
            {
              name: Type.Optional(
                Type.String({ description: 'The name of the field.', examples: ['title'] }),
              ),
              table: Type.Optional(
                Type.String({ description: 'The collection of the field.', examples: ['posts'] }),
              ),
              type: Type.Optional(
                Type.String({ description: 'The type of the field.', examples: ['string'] }),
              ),
              default_value: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The default value of the field.', examples: [null] }),
                  Type.Null(),
                ]),
              ),
              max_length: Type.Optional(
                Type.Union([
                  Type.Integer({ description: 'The max length of the field.', examples: [null] }),
                  Type.Null(),
                ]),
              ),
              is_nullable: Type.Optional(
                Type.Boolean({ description: 'If the field is nullable.', examples: [false] }),
              ),
              is_primary_key: Type.Optional(
                Type.Boolean({ description: 'If the field is primary key.', examples: [false] }),
              ),
              has_auto_increment: Type.Optional(
                Type.Boolean({
                  description: 'If the field has auto increment.',
                  examples: [false],
                }),
              ),
              foreign_key_column: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Related column from the foreign key constraint.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              foreign_key_table: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Related table from the foreign key constraint.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              comment: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Comment as saved in the database.',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
              schema: Type.Optional(
                Type.String({ description: 'Database schema (pg only).', examples: ['public'] }),
              ),
              foreign_key_schema: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Related schema from the foreign key constraint (pg only).',
                    examples: [null],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'The schema info.' },
          ),
        ),
        meta: Type.Optional(
          Type.Union([
            Type.Object(
              {
                id: Type.Optional(
                  Type.Integer({
                    description:
                      'Unique identifier for the field in the `directus_fields` collection.',
                    examples: [3],
                  }),
                ),
                collection: Type.Optional(
                  Type.String({
                    description: 'Unique name of the collection this field is in.',
                    examples: ['posts'],
                  }),
                ),
                field: Type.Optional(
                  Type.String({
                    description:
                      'Unique name of the field. Field name is unique within the collection.',
                    examples: ['title'],
                  }),
                ),
                special: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description: 'Transformation flag for field',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                'system-interface': Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'What interface is used in the admin app to edit the value for this field.',
                      examples: ['primary-key'],
                    }),
                    Type.Null(),
                  ]),
                ),
                options: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          "Options for the interface that's used. This format is based on the individual interface.",
                        examples: [null],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                display: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'What display is used in the admin app to display the value for this field.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                display_options: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          "Options for the display that's used. This format is based on the individual display.",
                        examples: [null],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                locked: Type.Optional(
                  Type.Boolean({
                    description:
                      'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                    examples: [true],
                  }),
                ),
                readonly: Type.Optional(
                  Type.Boolean({
                    description: 'Prevents the user from editing the value in the field.',
                    examples: [false],
                  }),
                ),
                hidden: Type.Optional(
                  Type.Boolean({
                    description: 'If this field should be hidden.',
                    examples: [true],
                  }),
                ),
                sort: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description: 'Sort order of this field on the edit page of the admin app.',
                      examples: [1],
                    }),
                    Type.Null(),
                  ]),
                ),
                width: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('half'),
                        Type.Literal('half-left'),
                        Type.Literal('half-right'),
                        Type.Literal('full'),
                        Type.Literal('fill'),
                      ],
                      { description: 'Width of the field on the edit form.', examples: [null] },
                    ),
                    Type.Null(),
                  ]),
                ),
                group: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      description: 'What field group this field is part of.',
                      examples: [null],
                    }),
                    Type.Null(),
                  ]),
                ),
                translation: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                        examples: [null],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                note: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                      examples: [''],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'The meta info.' },
            ),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
