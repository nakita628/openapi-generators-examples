import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, FieldsSchema } from '../../components/schemas'

export const FieldsModel = {
  getFieldsResponse200: t.Object({ data: t.Optional(t.Array(FieldsSchema)) }),
  getFieldsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFieldsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionFieldsParams: t.Object({ collection: t.String() }),
  getCollectionFieldsResponse200: t.Object({ data: t.Optional(t.Array(FieldsSchema)) }),
  getCollectionFieldsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionFieldsResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFieldParams: t.Object({ collection: t.String() }),
  createFieldBody: t.Object({
    field: t.String({
      example: 'id',
      description: 'Unique name of the field. Field name is unique within the collection.',
    }),
    type: t.String({
      example: 'integer',
      description: 'Directus specific data type. Used to cast values in the API.',
    }),
    schema: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'title', description: 'The name of the field.' })),
          table: t.Optional(
            t.String({ example: 'posts', description: 'The collection of the field.' }),
          ),
          type: t.Optional(t.String({ example: 'string', description: 'The type of the field.' })),
          default_value: t.Optional(
            t.Union([
              t.String({ example: null, description: 'The default value of the field.' }),
              t.Null(),
            ]),
          ),
          max_length: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: null,
                description: 'The max length of the field.',
              }),
              t.Null(),
            ]),
          ),
          is_nullable: t.Optional(
            t.Boolean({ example: false, description: 'If the field is nullable.' }),
          ),
          is_primary_key: t.Optional(
            t.Boolean({ example: false, description: 'If the field is primary key.' }),
          ),
          has_auto_increment: t.Optional(
            t.Boolean({ example: false, description: 'If the field has auto increment.' }),
          ),
          foreign_key_column: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Related column from the foreign key constraint.',
              }),
              t.Null(),
            ]),
          ),
          foreign_key_table: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Related table from the foreign key constraint.',
              }),
              t.Null(),
            ]),
          ),
          comment: t.Optional(
            t.Union([
              t.String({ example: null, description: 'Comment as saved in the database.' }),
              t.Null(),
            ]),
          ),
          schema: t.Optional(
            t.String({ example: 'public', description: 'Database schema (pg only).' }),
          ),
          foreign_key_schema: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Related schema from the foreign key constraint (pg only).',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'The schema info.' },
      ),
    ),
    meta: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'Unique identifier for the field in the `directus_fields` collection.',
              }),
            ),
            collection: t.Optional(
              t.String({
                example: 'posts',
                description: 'Unique name of the collection this field is in.',
              }),
            ),
            field: t.Optional(
              t.String({
                example: 'title',
                description:
                  'Unique name of the field. Field name is unique within the collection.',
              }),
            ),
            special: t.Optional(
              t.Union([
                t.Array(t.String(), {
                  example: null,
                  description: 'Transformation flag for field',
                }),
                t.Null(),
              ]),
            ),
            'system-interface': t.Optional(
              t.Union([
                t.String({
                  example: 'primary-key',
                  description:
                    'What interface is used in the admin app to edit the value for this field.',
                }),
                t.Null(),
              ]),
            ),
            options: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    example: null,
                    description:
                      "Options for the interface that's used. This format is based on the individual interface.",
                  },
                ),
                t.Null(),
              ]),
            ),
            display: t.Optional(
              t.Union([
                t.String({
                  example: null,
                  description:
                    'What display is used in the admin app to display the value for this field.',
                }),
                t.Null(),
              ]),
            ),
            display_options: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    example: null,
                    description:
                      "Options for the display that's used. This format is based on the individual display.",
                  },
                ),
                t.Null(),
              ]),
            ),
            locked: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
              }),
            ),
            readonly: t.Optional(
              t.Boolean({
                example: false,
                description: 'Prevents the user from editing the value in the field.',
              }),
            ),
            hidden: t.Optional(
              t.Boolean({ example: true, description: 'If this field should be hidden.' }),
            ),
            sort: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Sort order of this field on the edit page of the admin app.',
                }),
                t.Null(),
              ]),
            ),
            width: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.Literal('half'),
                    t.Literal('half-left'),
                    t.Literal('half-right'),
                    t.Literal('full'),
                    t.Literal('fill'),
                    t.Null(),
                  ],
                  { example: null, description: 'Width of the field on the edit form.' },
                ),
                t.Null(),
              ]),
            ),
            group: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  example: null,
                  description: 'What field group this field is part of.',
                }),
                t.Null(),
              ]),
            ),
            translation: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    example: null,
                    description:
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                  },
                ),
                t.Null(),
              ]),
            ),
            note: t.Optional(
              t.Union([
                t.String({
                  example: '',
                  description:
                    'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'The meta info.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  createFieldResponse200: t.Object({ data: t.Optional(FieldsSchema) }),
  createFieldResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFieldResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionFieldParams: t.Object({ collection: t.String(), id: t.String() }),
  getCollectionFieldResponse200: t.Object({ data: t.Optional(FieldsSchema) }),
  getCollectionFieldResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCollectionFieldResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFieldParams: t.Object({ collection: t.String(), id: t.String() }),
  deleteFieldResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFieldResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFieldParams: t.Object({ collection: t.String(), id: t.String() }),
  updateFieldBody: t.Object({
    field: t.Optional(
      t.String({
        example: 'id',
        description: 'Unique name of the field. Field name is unique within the collection.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'integer',
        description: 'Directus specific data type. Used to cast values in the API.',
      }),
    ),
    schema: t.Optional(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'title', description: 'The name of the field.' })),
          table: t.Optional(
            t.String({ example: 'posts', description: 'The collection of the field.' }),
          ),
          type: t.Optional(t.String({ example: 'string', description: 'The type of the field.' })),
          default_value: t.Optional(
            t.Union([
              t.String({ example: null, description: 'The default value of the field.' }),
              t.Null(),
            ]),
          ),
          max_length: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: null,
                description: 'The max length of the field.',
              }),
              t.Null(),
            ]),
          ),
          is_nullable: t.Optional(
            t.Boolean({ example: false, description: 'If the field is nullable.' }),
          ),
          is_primary_key: t.Optional(
            t.Boolean({ example: false, description: 'If the field is primary key.' }),
          ),
          has_auto_increment: t.Optional(
            t.Boolean({ example: false, description: 'If the field has auto increment.' }),
          ),
          foreign_key_column: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Related column from the foreign key constraint.',
              }),
              t.Null(),
            ]),
          ),
          foreign_key_table: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Related table from the foreign key constraint.',
              }),
              t.Null(),
            ]),
          ),
          comment: t.Optional(
            t.Union([
              t.String({ example: null, description: 'Comment as saved in the database.' }),
              t.Null(),
            ]),
          ),
          schema: t.Optional(
            t.String({ example: 'public', description: 'Database schema (pg only).' }),
          ),
          foreign_key_schema: t.Optional(
            t.Union([
              t.String({
                example: null,
                description: 'Related schema from the foreign key constraint (pg only).',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'The schema info.' },
      ),
    ),
    meta: t.Optional(
      t.Union([
        t.Object(
          {
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 3,
                description: 'Unique identifier for the field in the `directus_fields` collection.',
              }),
            ),
            collection: t.Optional(
              t.String({
                example: 'posts',
                description: 'Unique name of the collection this field is in.',
              }),
            ),
            field: t.Optional(
              t.String({
                example: 'title',
                description:
                  'Unique name of the field. Field name is unique within the collection.',
              }),
            ),
            special: t.Optional(
              t.Union([
                t.Array(t.String(), {
                  example: null,
                  description: 'Transformation flag for field',
                }),
                t.Null(),
              ]),
            ),
            'system-interface': t.Optional(
              t.Union([
                t.String({
                  example: 'primary-key',
                  description:
                    'What interface is used in the admin app to edit the value for this field.',
                }),
                t.Null(),
              ]),
            ),
            options: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    example: null,
                    description:
                      "Options for the interface that's used. This format is based on the individual interface.",
                  },
                ),
                t.Null(),
              ]),
            ),
            display: t.Optional(
              t.Union([
                t.String({
                  example: null,
                  description:
                    'What display is used in the admin app to display the value for this field.',
                }),
                t.Null(),
              ]),
            ),
            display_options: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    example: null,
                    description:
                      "Options for the display that's used. This format is based on the individual display.",
                  },
                ),
                t.Null(),
              ]),
            ),
            locked: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
              }),
            ),
            readonly: t.Optional(
              t.Boolean({
                example: false,
                description: 'Prevents the user from editing the value in the field.',
              }),
            ),
            hidden: t.Optional(
              t.Boolean({ example: true, description: 'If this field should be hidden.' }),
            ),
            sort: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Sort order of this field on the edit page of the admin app.',
                }),
                t.Null(),
              ]),
            ),
            width: t.Optional(
              t.Union([
                t.Union(
                  [
                    t.Literal('half'),
                    t.Literal('half-left'),
                    t.Literal('half-right'),
                    t.Literal('full'),
                    t.Literal('fill'),
                    t.Null(),
                  ],
                  { example: null, description: 'Width of the field on the edit form.' },
                ),
                t.Null(),
              ]),
            ),
            group: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  example: null,
                  description: 'What field group this field is part of.',
                }),
                t.Null(),
              ]),
            ),
            translation: t.Optional(
              t.Union([
                t.Object(
                  {},
                  {
                    example: null,
                    description:
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                  },
                ),
                t.Null(),
              ]),
            ),
            note: t.Optional(
              t.Union([
                t.String({
                  example: '',
                  description:
                    'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'The meta info.' },
        ),
        t.Null(),
      ]),
    ),
  }),
  updateFieldResponse200: t.Object({ data: t.Optional(FieldsSchema) }),
  updateFieldResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFieldResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type FieldsModel = { [k in keyof typeof FieldsModel]: UnwrapSchema<(typeof FieldsModel)[k]> }
