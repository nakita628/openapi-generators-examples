import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ApplicationSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the app.' }),
    url: Type.Optional(
      Type.String({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
    ),
  },
  { ref: 'application' },
)

export type Application = Static<typeof ApplicationSchema>

export const WorkspaceSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the app.' }),
    url: Type.Optional(
      Type.String({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
    ),
  },
  { ref: 'workspace' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const ApplicationOutputSchema = Type.Object(
  {
    data: Type.Object({
      name: Type.String({ description: 'The name of the app.' }),
      url: Type.String({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
      _id: Type.String({ description: 'The ID of the app.' }),
      status: Type.Union([Type.Literal('development'), Type.Literal('published')], {
        description:
          'The status of the app, stating it if is the development or published version.',
      }),
      createdAt: Type.String({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
      updatedAt: Type.String({
        description: 'States the last time the app was updated - stored in ISO format.',
      }),
      version: Type.String({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
      tenantId: Type.Optional(
        Type.String({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        }),
      ),
      lockedBy: Type.Optional(
        Type.Object({}, { description: 'The user this app is currently being built by.' }),
      ),
    }),
  },
  { ref: 'applicationOutput' },
)

export type ApplicationOutput = Static<typeof ApplicationOutputSchema>

export const WorkspaceOutputSchema = Type.Object(
  {
    data: Type.Object({
      name: Type.String({ description: 'The name of the app.' }),
      url: Type.String({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
      _id: Type.String({ description: 'The ID of the app.' }),
      status: Type.Union([Type.Literal('development'), Type.Literal('published')], {
        description:
          'The status of the app, stating it if is the development or published version.',
      }),
      createdAt: Type.String({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
      updatedAt: Type.String({
        description: 'States the last time the app was updated - stored in ISO format.',
      }),
      version: Type.String({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
      tenantId: Type.Optional(
        Type.String({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        }),
      ),
      lockedBy: Type.Optional(
        Type.Object({}, { description: 'The user this app is currently being built by.' }),
      ),
    }),
  },
  { ref: 'workspaceOutput' },
)

export type WorkspaceOutput = Static<typeof WorkspaceOutputSchema>

export const ApplicationSearchSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        name: Type.String({ description: 'The name of the app.' }),
        url: Type.String({
          description: 'The URL by which the app is accessed, this must be URL encoded.',
        }),
        _id: Type.String({ description: 'The ID of the app.' }),
        status: Type.Union([Type.Literal('development'), Type.Literal('published')], {
          description:
            'The status of the app, stating it if is the development or published version.',
        }),
        createdAt: Type.String({
          description: 'States when the app was created, will be constant. Stored in ISO format.',
        }),
        updatedAt: Type.String({
          description: 'States the last time the app was updated - stored in ISO format.',
        }),
        version: Type.String({
          description: 'States the version of the Budibase client this app is currently based on.',
        }),
        tenantId: Type.Optional(
          Type.String({
            description:
              'In a multi-tenant environment this will state the tenant this app is within.',
          }),
        ),
        lockedBy: Type.Optional(
          Type.Object({}, { description: 'The user this app is currently being built by.' }),
        ),
      }),
    ),
  },
  { ref: 'applicationSearch' },
)

export type ApplicationSearch = Static<typeof ApplicationSearchSchema>

export const WorkspaceSearchSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        name: Type.String({ description: 'The name of the app.' }),
        url: Type.String({
          description: 'The URL by which the app is accessed, this must be URL encoded.',
        }),
        _id: Type.String({ description: 'The ID of the app.' }),
        status: Type.Union([Type.Literal('development'), Type.Literal('published')], {
          description:
            'The status of the app, stating it if is the development or published version.',
        }),
        createdAt: Type.String({
          description: 'States when the app was created, will be constant. Stored in ISO format.',
        }),
        updatedAt: Type.String({
          description: 'States the last time the app was updated - stored in ISO format.',
        }),
        version: Type.String({
          description: 'States the version of the Budibase client this app is currently based on.',
        }),
        tenantId: Type.Optional(
          Type.String({
            description:
              'In a multi-tenant environment this will state the tenant this app is within.',
          }),
        ),
        lockedBy: Type.Optional(
          Type.Object({}, { description: 'The user this app is currently being built by.' }),
        ),
      }),
    ),
  },
  { ref: 'workspaceSearch' },
)

export type WorkspaceSearch = Static<typeof WorkspaceSearchSchema>

export const DeploymentOutputSchema = Type.Object(
  {
    data: Type.Object({
      _id: Type.String({ description: 'The ID of the app.' }),
      status: Type.Union([Type.Literal('SUCCESS'), Type.Literal('FAILURE')], {
        description: 'Status of the deployment, whether it succeeded or failed',
      }),
      appUrl: Type.String({ description: 'The URL of the published app' }),
    }),
  },
  { ref: 'deploymentOutput' },
)

export type DeploymentOutput = Static<typeof DeploymentOutputSchema>

export const AppExportSchema = Type.Object(
  {
    encryptPassword: Type.String({
      description: 'An optional password used to encrypt the export.',
    }),
    excludeRows: Type.Boolean({
      description: 'Set whether the internal table rows should be excluded from the export.',
    }),
  },
  { ref: 'appExport' },
)

export type AppExport = Static<typeof AppExportSchema>

export const WorkspaceExportSchema = Type.Object(
  {
    encryptPassword: Type.String({
      description: 'An optional password used to encrypt the export.',
    }),
    excludeRows: Type.Boolean({
      description: 'Set whether the internal table rows should be excluded from the export.',
    }),
  },
  { ref: 'workspaceExport' },
)

export type WorkspaceExport = Static<typeof WorkspaceExportSchema>

export const RowSchema = Type.Record(
  Type.String(),
  Type.Any({ description: 'Key value properties of any type, depending on the table schema.' }),
  { ref: 'row', description: 'The row to be created/updated, based on the table schema.' },
)

export type Row = Static<typeof RowSchema>

export const SearchOutputSchema = Type.Object(
  {
    data: Type.Array(Type.Object({}), {
      description:
        'An array of rows, these will each contain an _id field which can be used to update or delete them.',
    }),
    bookmark: Type.Optional(
      Type.Union([Type.String(), Type.Integer()], {
        description: 'If pagination in use, this should be provided.',
      }),
    ),
    hasNextPage: Type.Optional(
      Type.Boolean({
        description: 'If pagination in use, this will determine if there is another page to fetch.',
      }),
    ),
  },
  { ref: 'searchOutput' },
)

export type SearchOutput = Static<typeof SearchOutputSchema>

export const RowOutputSchema = Type.Object(
  {
    data: Type.Object(
      {
        _id: Type.String({ description: 'The ID of the row.' }),
        tableId: Type.String({ description: 'The ID of the table this row comes from.' }),
      },
      {
        additionalProperties: Type.Any({
          description: 'Key value properties of any type, depending on the table schema.',
        }),
        description: 'The row to be created/updated, based on the table schema.',
      },
    ),
  },
  { ref: 'rowOutput' },
)

export type RowOutput = Static<typeof RowOutputSchema>

export const TableSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the table.' }),
    primaryDisplay: Type.Optional(
      Type.String({
        description:
          'The name of the column which should be used in relationship tags when relating to this table.',
      }),
    ),
    schema: Type.Record(
      Type.String(),
      Type.Union([
        Type.Object({
          type: Type.Optional(Type.Literal('link', { description: 'A relationship column.' })),
          constraints: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(Type.String()),
                presence: Type.Optional(
                  Type.Union([
                    Type.Boolean({ description: 'Defines whether the column is required or not.' }),
                    Type.Object(
                      {
                        allowEmpty: Type.Optional(
                          Type.Boolean({
                            description: 'Defines whether the value is allowed to be empty or not.',
                          }),
                        ),
                      },
                      { description: 'Defines whether the column is required or not.' },
                    ),
                  ]),
                ),
                inclusion: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Defines the valid values for this column.',
                  }),
                ),
              },
              {
                description:
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
              },
            ),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the column.' })),
          autocolumn: Type.Optional(
            Type.Boolean({ description: 'Defines whether the column is automatically generated.' }),
          ),
          width: Type.Optional(
            Type.Number({ description: 'Defines the width of the column in the data UI.' }),
          ),
          fieldName: Type.Optional(
            Type.String({
              description:
                'The name of the column which a relationship column is related to in another table.',
            }),
          ),
          tableId: Type.Optional(
            Type.String({
              description: 'The ID of the table which a relationship column is related to.',
            }),
          ),
          relationshipType: Type.Optional(
            Type.Union(
              [
                Type.Literal('one-to-many'),
                Type.Literal('many-to-one'),
                Type.Literal('many-to-many'),
              ],
              {
                description: 'Defines the type of relationship that this column will be used for.',
              },
            ),
          ),
          through: Type.Optional(
            Type.String({
              description:
                'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
            }),
          ),
          foreignKey: Type.Optional(
            Type.String({
              description:
                'When using a SQL table that contains a one to many relationship this defines the foreign key.',
            }),
          ),
          throughFrom: Type.Optional(
            Type.String({
              description:
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
            }),
          ),
          throughTo: Type.Optional(
            Type.String({
              description:
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
            }),
          ),
        }),
        Type.Object({
          type: Type.Optional(Type.Literal('formula', { description: 'A formula column.' })),
          constraints: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(Type.String()),
                presence: Type.Optional(
                  Type.Union([
                    Type.Boolean({ description: 'Defines whether the column is required or not.' }),
                    Type.Object(
                      {
                        allowEmpty: Type.Optional(
                          Type.Boolean({
                            description: 'Defines whether the value is allowed to be empty or not.',
                          }),
                        ),
                      },
                      { description: 'Defines whether the column is required or not.' },
                    ),
                  ]),
                ),
                inclusion: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Defines the valid values for this column.',
                  }),
                ),
              },
              {
                description:
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
              },
            ),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the column.' })),
          autocolumn: Type.Optional(
            Type.Boolean({ description: 'Defines whether the column is automatically generated.' }),
          ),
          width: Type.Optional(
            Type.Number({ description: 'Defines the width of the column in the data UI.' }),
          ),
          formula: Type.Optional(
            Type.String({
              description:
                'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
            }),
          ),
          formulaType: Type.Optional(
            Type.Union([Type.Literal('static'), Type.Literal('dynamic')], {
              description: 'Defines whether this is a static or dynamic formula.',
            }),
          ),
        }),
        Type.Object({
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('string'),
                Type.Literal('longform'),
                Type.Literal('options'),
                Type.Literal('number'),
                Type.Literal('boolean'),
                Type.Literal('array'),
                Type.Literal('datetime'),
                Type.Literal('attachment'),
                Type.Literal('attachment_single'),
                Type.Literal('auto'),
                Type.Literal('ai'),
                Type.Literal('json'),
                Type.Literal('internal'),
                Type.Literal('barcodeqr'),
                Type.Literal('signature_single'),
                Type.Literal('bigint'),
                Type.Literal('bb_reference'),
                Type.Literal('bb_reference_single'),
              ],
              {
                description:
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
              },
            ),
          ),
          constraints: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(Type.String()),
                presence: Type.Optional(
                  Type.Union([
                    Type.Boolean({ description: 'Defines whether the column is required or not.' }),
                    Type.Object(
                      {
                        allowEmpty: Type.Optional(
                          Type.Boolean({
                            description: 'Defines whether the value is allowed to be empty or not.',
                          }),
                        ),
                      },
                      { description: 'Defines whether the column is required or not.' },
                    ),
                  ]),
                ),
                inclusion: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Defines the valid values for this column.',
                  }),
                ),
              },
              {
                description:
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
              },
            ),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the column.' })),
          autocolumn: Type.Optional(
            Type.Boolean({ description: 'Defines whether the column is automatically generated.' }),
          ),
          width: Type.Optional(
            Type.Number({ description: 'Defines the width of the column in the data UI.' }),
          ),
        }),
      ]),
    ),
  },
  { ref: 'table', description: 'The table to be created/updated.' },
)

export type Table = Static<typeof TableSchema>

export const TableOutputSchema = Type.Object(
  {
    data: Type.Object(
      {
        name: Type.String({ description: 'The name of the table.' }),
        primaryDisplay: Type.Optional(
          Type.String({
            description:
              'The name of the column which should be used in relationship tags when relating to this table.',
          }),
        ),
        schema: Type.Record(
          Type.String(),
          Type.Union([
            Type.Object({
              type: Type.Optional(Type.Literal('link', { description: 'A relationship column.' })),
              constraints: Type.Optional(
                Type.Object(
                  {
                    type: Type.Optional(Type.String()),
                    presence: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description: 'Defines whether the column is required or not.',
                        }),
                        Type.Object(
                          {
                            allowEmpty: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Defines whether the value is allowed to be empty or not.',
                              }),
                            ),
                          },
                          { description: 'Defines whether the column is required or not.' },
                        ),
                      ]),
                    ),
                    inclusion: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Defines the valid values for this column.',
                      }),
                    ),
                  },
                  {
                    description:
                      'A constraint can be applied to the column which will be validated against when a row is saved.',
                  },
                ),
              ),
              name: Type.Optional(Type.String({ description: 'The name of the column.' })),
              autocolumn: Type.Optional(
                Type.Boolean({
                  description: 'Defines whether the column is automatically generated.',
                }),
              ),
              width: Type.Optional(
                Type.Number({ description: 'Defines the width of the column in the data UI.' }),
              ),
              fieldName: Type.Optional(
                Type.String({
                  description:
                    'The name of the column which a relationship column is related to in another table.',
                }),
              ),
              tableId: Type.Optional(
                Type.String({
                  description: 'The ID of the table which a relationship column is related to.',
                }),
              ),
              relationshipType: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('one-to-many'),
                    Type.Literal('many-to-one'),
                    Type.Literal('many-to-many'),
                  ],
                  {
                    description:
                      'Defines the type of relationship that this column will be used for.',
                  },
                ),
              ),
              through: Type.Optional(
                Type.String({
                  description:
                    'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                }),
              ),
              foreignKey: Type.Optional(
                Type.String({
                  description:
                    'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                }),
              ),
              throughFrom: Type.Optional(
                Type.String({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                }),
              ),
              throughTo: Type.Optional(
                Type.String({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                }),
              ),
            }),
            Type.Object({
              type: Type.Optional(Type.Literal('formula', { description: 'A formula column.' })),
              constraints: Type.Optional(
                Type.Object(
                  {
                    type: Type.Optional(Type.String()),
                    presence: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description: 'Defines whether the column is required or not.',
                        }),
                        Type.Object(
                          {
                            allowEmpty: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Defines whether the value is allowed to be empty or not.',
                              }),
                            ),
                          },
                          { description: 'Defines whether the column is required or not.' },
                        ),
                      ]),
                    ),
                    inclusion: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Defines the valid values for this column.',
                      }),
                    ),
                  },
                  {
                    description:
                      'A constraint can be applied to the column which will be validated against when a row is saved.',
                  },
                ),
              ),
              name: Type.Optional(Type.String({ description: 'The name of the column.' })),
              autocolumn: Type.Optional(
                Type.Boolean({
                  description: 'Defines whether the column is automatically generated.',
                }),
              ),
              width: Type.Optional(
                Type.Number({ description: 'Defines the width of the column in the data UI.' }),
              ),
              formula: Type.Optional(
                Type.String({
                  description:
                    'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                }),
              ),
              formulaType: Type.Optional(
                Type.Union([Type.Literal('static'), Type.Literal('dynamic')], {
                  description: 'Defines whether this is a static or dynamic formula.',
                }),
              ),
            }),
            Type.Object({
              type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('string'),
                    Type.Literal('longform'),
                    Type.Literal('options'),
                    Type.Literal('number'),
                    Type.Literal('boolean'),
                    Type.Literal('array'),
                    Type.Literal('datetime'),
                    Type.Literal('attachment'),
                    Type.Literal('attachment_single'),
                    Type.Literal('auto'),
                    Type.Literal('ai'),
                    Type.Literal('json'),
                    Type.Literal('internal'),
                    Type.Literal('barcodeqr'),
                    Type.Literal('signature_single'),
                    Type.Literal('bigint'),
                    Type.Literal('bb_reference'),
                    Type.Literal('bb_reference_single'),
                  ],
                  {
                    description:
                      'Defines the type of the column, most explain themselves, a link column is a relationship.',
                  },
                ),
              ),
              constraints: Type.Optional(
                Type.Object(
                  {
                    type: Type.Optional(Type.String()),
                    presence: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description: 'Defines whether the column is required or not.',
                        }),
                        Type.Object(
                          {
                            allowEmpty: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Defines whether the value is allowed to be empty or not.',
                              }),
                            ),
                          },
                          { description: 'Defines whether the column is required or not.' },
                        ),
                      ]),
                    ),
                    inclusion: Type.Optional(
                      Type.Array(Type.Any(), {
                        description: 'Defines the valid values for this column.',
                      }),
                    ),
                  },
                  {
                    description:
                      'A constraint can be applied to the column which will be validated against when a row is saved.',
                  },
                ),
              ),
              name: Type.Optional(Type.String({ description: 'The name of the column.' })),
              autocolumn: Type.Optional(
                Type.Boolean({
                  description: 'Defines whether the column is automatically generated.',
                }),
              ),
              width: Type.Optional(
                Type.Number({ description: 'Defines the width of the column in the data UI.' }),
              ),
            }),
          ]),
        ),
        _id: Type.String({ description: 'The ID of the table.' }),
      },
      { description: 'The table to be created/updated.' },
    ),
  },
  { ref: 'tableOutput' },
)

export type TableOutput = Static<typeof TableOutputSchema>

export const TableSearchSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object(
        {
          name: Type.String({ description: 'The name of the table.' }),
          primaryDisplay: Type.Optional(
            Type.String({
              description:
                'The name of the column which should be used in relationship tags when relating to this table.',
            }),
          ),
          schema: Type.Record(
            Type.String(),
            Type.Union([
              Type.Object({
                type: Type.Optional(
                  Type.Literal('link', { description: 'A relationship column.' }),
                ),
                constraints: Type.Optional(
                  Type.Object(
                    {
                      type: Type.Optional(Type.String()),
                      presence: Type.Optional(
                        Type.Union([
                          Type.Boolean({
                            description: 'Defines whether the column is required or not.',
                          }),
                          Type.Object(
                            {
                              allowEmpty: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Defines whether the value is allowed to be empty or not.',
                                }),
                              ),
                            },
                            { description: 'Defines whether the column is required or not.' },
                          ),
                        ]),
                      ),
                      inclusion: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'Defines the valid values for this column.',
                        }),
                      ),
                    },
                    {
                      description:
                        'A constraint can be applied to the column which will be validated against when a row is saved.',
                    },
                  ),
                ),
                name: Type.Optional(Type.String({ description: 'The name of the column.' })),
                autocolumn: Type.Optional(
                  Type.Boolean({
                    description: 'Defines whether the column is automatically generated.',
                  }),
                ),
                width: Type.Optional(
                  Type.Number({ description: 'Defines the width of the column in the data UI.' }),
                ),
                fieldName: Type.Optional(
                  Type.String({
                    description:
                      'The name of the column which a relationship column is related to in another table.',
                  }),
                ),
                tableId: Type.Optional(
                  Type.String({
                    description: 'The ID of the table which a relationship column is related to.',
                  }),
                ),
                relationshipType: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('one-to-many'),
                      Type.Literal('many-to-one'),
                      Type.Literal('many-to-many'),
                    ],
                    {
                      description:
                        'Defines the type of relationship that this column will be used for.',
                    },
                  ),
                ),
                through: Type.Optional(
                  Type.String({
                    description:
                      'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                  }),
                ),
                foreignKey: Type.Optional(
                  Type.String({
                    description:
                      'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                  }),
                ),
                throughFrom: Type.Optional(
                  Type.String({
                    description:
                      'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                  }),
                ),
                throughTo: Type.Optional(
                  Type.String({
                    description:
                      'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                  }),
                ),
              }),
              Type.Object({
                type: Type.Optional(Type.Literal('formula', { description: 'A formula column.' })),
                constraints: Type.Optional(
                  Type.Object(
                    {
                      type: Type.Optional(Type.String()),
                      presence: Type.Optional(
                        Type.Union([
                          Type.Boolean({
                            description: 'Defines whether the column is required or not.',
                          }),
                          Type.Object(
                            {
                              allowEmpty: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Defines whether the value is allowed to be empty or not.',
                                }),
                              ),
                            },
                            { description: 'Defines whether the column is required or not.' },
                          ),
                        ]),
                      ),
                      inclusion: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'Defines the valid values for this column.',
                        }),
                      ),
                    },
                    {
                      description:
                        'A constraint can be applied to the column which will be validated against when a row is saved.',
                    },
                  ),
                ),
                name: Type.Optional(Type.String({ description: 'The name of the column.' })),
                autocolumn: Type.Optional(
                  Type.Boolean({
                    description: 'Defines whether the column is automatically generated.',
                  }),
                ),
                width: Type.Optional(
                  Type.Number({ description: 'Defines the width of the column in the data UI.' }),
                ),
                formula: Type.Optional(
                  Type.String({
                    description:
                      'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                  }),
                ),
                formulaType: Type.Optional(
                  Type.Union([Type.Literal('static'), Type.Literal('dynamic')], {
                    description: 'Defines whether this is a static or dynamic formula.',
                  }),
                ),
              }),
              Type.Object({
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('string'),
                      Type.Literal('longform'),
                      Type.Literal('options'),
                      Type.Literal('number'),
                      Type.Literal('boolean'),
                      Type.Literal('array'),
                      Type.Literal('datetime'),
                      Type.Literal('attachment'),
                      Type.Literal('attachment_single'),
                      Type.Literal('auto'),
                      Type.Literal('ai'),
                      Type.Literal('json'),
                      Type.Literal('internal'),
                      Type.Literal('barcodeqr'),
                      Type.Literal('signature_single'),
                      Type.Literal('bigint'),
                      Type.Literal('bb_reference'),
                      Type.Literal('bb_reference_single'),
                    ],
                    {
                      description:
                        'Defines the type of the column, most explain themselves, a link column is a relationship.',
                    },
                  ),
                ),
                constraints: Type.Optional(
                  Type.Object(
                    {
                      type: Type.Optional(Type.String()),
                      presence: Type.Optional(
                        Type.Union([
                          Type.Boolean({
                            description: 'Defines whether the column is required or not.',
                          }),
                          Type.Object(
                            {
                              allowEmpty: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Defines whether the value is allowed to be empty or not.',
                                }),
                              ),
                            },
                            { description: 'Defines whether the column is required or not.' },
                          ),
                        ]),
                      ),
                      inclusion: Type.Optional(
                        Type.Array(Type.Any(), {
                          description: 'Defines the valid values for this column.',
                        }),
                      ),
                    },
                    {
                      description:
                        'A constraint can be applied to the column which will be validated against when a row is saved.',
                    },
                  ),
                ),
                name: Type.Optional(Type.String({ description: 'The name of the column.' })),
                autocolumn: Type.Optional(
                  Type.Boolean({
                    description: 'Defines whether the column is automatically generated.',
                  }),
                ),
                width: Type.Optional(
                  Type.Number({ description: 'Defines the width of the column in the data UI.' }),
                ),
              }),
            ]),
          ),
          _id: Type.String({ description: 'The ID of the table.' }),
        },
        { description: 'The table to be created/updated.' },
      ),
    ),
  },
  { ref: 'tableSearch' },
)

export type TableSearch = Static<typeof TableSearchSchema>

export const ExecuteQuerySchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({
          description: 'Key value properties of any type, depending on the query output schema.',
        }),
        {
          description:
            'This contains the required parameters for the query, this depends on query type, setup and bindings.',
        },
      ),
    ),
    pagination: Type.Optional(
      Type.Object(
        {
          page: Type.Optional(
            Type.String({ description: 'The page which has been returned from a previous query.' }),
          ),
          limit: Type.Optional(
            Type.Number({ description: 'The number of rows to return per page.' }),
          ),
        },
        {
          description:
            'For supported query types (currently on REST) pagination can be performed using these properties.',
        },
      ),
    ),
  },
  { ref: 'executeQuery', description: 'The parameters required for executing a query.' },
)

export type ExecuteQuery = Static<typeof ExecuteQuerySchema>

export const ExecuteQueryOutputSchema = Type.Object(
  {
    data: Type.Array(Type.Object({}), { description: 'The data response from the query.' }),
    extra: Type.Optional(
      Type.Object(
        {
          headers: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'If carrying out a REST request, this will contain the response headers.',
              },
            ),
          ),
          raw: Type.Optional(Type.String({ description: 'The raw query response, as a string.' })),
        },
        { description: 'Extra information that is not part of the main data, e.g. headers.' },
      ),
    ),
    pagination: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'If pagination is supported, this will contain the bookmark/anchor information for it.',
        },
      ),
    ),
  },
  { ref: 'executeQueryOutput' },
)

export type ExecuteQueryOutput = Static<typeof ExecuteQueryOutputSchema>

export const QuerySchema = Type.Object(
  {
    _id: Type.String({ description: 'The ID of the query.' }),
    datasourceId: Type.Optional(
      Type.String({ description: 'The ID of the datasource the query belongs to.' }),
    ),
    parameters: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The bindings which are required to perform this query.',
      }),
    ),
    fields: Type.Optional(
      Type.Object(
        {},
        { description: 'The fields that are used to perform this query, e.g. the sql statement' },
      ),
    ),
    queryVerb: Type.Optional(
      Type.Union(
        [
          Type.Literal('create'),
          Type.Literal('read'),
          Type.Literal('update'),
          Type.Literal('delete'),
        ],
        { description: 'The verb that describes this query.' },
      ),
    ),
    name: Type.String({ description: 'The name of the query.' }),
    schema: Type.Object(
      {},
      { description: 'The schema of the data returned when the query is executed.' },
    ),
    transformer: Type.Optional(
      Type.String({
        description:
          'The JavaScript transformer function, applied after the query responds with data.',
      }),
    ),
    readable: Type.Optional(Type.Boolean({ description: 'Whether the query has readable data.' })),
  },
  { ref: 'query' },
)

export type Query = Static<typeof QuerySchema>

export const QuerySearchSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        _id: Type.String({ description: 'The ID of the query.' }),
        datasourceId: Type.Optional(
          Type.String({ description: 'The ID of the datasource the query belongs to.' }),
        ),
        parameters: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The bindings which are required to perform this query.',
          }),
        ),
        fields: Type.Optional(
          Type.Object(
            {},
            {
              description: 'The fields that are used to perform this query, e.g. the sql statement',
            },
          ),
        ),
        queryVerb: Type.Optional(
          Type.Union(
            [
              Type.Literal('create'),
              Type.Literal('read'),
              Type.Literal('update'),
              Type.Literal('delete'),
            ],
            { description: 'The verb that describes this query.' },
          ),
        ),
        name: Type.String({ description: 'The name of the query.' }),
        schema: Type.Object(
          {},
          { description: 'The schema of the data returned when the query is executed.' },
        ),
        transformer: Type.Optional(
          Type.String({
            description:
              'The JavaScript transformer function, applied after the query responds with data.',
          }),
        ),
        readable: Type.Optional(
          Type.Boolean({ description: 'Whether the query has readable data.' }),
        ),
      }),
    ),
  },
  { ref: 'querySearch' },
)

export type QuerySearch = Static<typeof QuerySearchSchema>

export const UserSchema = Type.Object(
  {
    email: Type.String({ description: 'The email address of the user, this must be unique.' }),
    password: Type.Optional(
      Type.String({
        description:
          'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
      }),
    ),
    status: Type.Optional(
      Type.Literal('active', { description: 'The status of the user, if they are active.' }),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the user' })),
    lastName: Type.Optional(Type.String({ description: 'The last name of the user' })),
    forceResetPassword: Type.Optional(
      Type.Boolean({
        description: 'If set to true forces the user to reset their password on first login.',
      }),
    ),
    builder: Type.Optional(
      Type.Object(
        {
          global: Type.Optional(
            Type.Boolean({
              description: 'If set to true the user will be able to build any app in the system.',
            }),
          ),
        },
        {
          description:
            'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
        },
      ),
    ),
    admin: Type.Optional(
      Type.Object(
        {
          global: Type.Optional(
            Type.Boolean({
              description: 'If set to true the user will be able to administrate the system.',
            }),
          ),
        },
        {
          description:
            'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
        },
      ),
    ),
    roles: Type.Optional(
      Type.Record(
        Type.String(),
        Type.String({
          description:
            'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
        }),
        {
          description:
            'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
        },
      ),
    ),
    userGroups: Type.Optional(
      Type.Array(Type.String({ pattern: '^gr_' }), {
        uniqueItems: true,
        description:
          "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
      }),
    ),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const UserOutputSchema = Type.Object(
  {
    data: Type.Object({
      email: Type.String({ description: 'The email address of the user, this must be unique.' }),
      password: Type.Optional(
        Type.String({
          description:
            'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
        }),
      ),
      status: Type.Optional(
        Type.Literal('active', { description: 'The status of the user, if they are active.' }),
      ),
      firstName: Type.Optional(Type.String({ description: 'The first name of the user' })),
      lastName: Type.Optional(Type.String({ description: 'The last name of the user' })),
      forceResetPassword: Type.Optional(
        Type.Boolean({
          description: 'If set to true forces the user to reset their password on first login.',
        }),
      ),
      builder: Type.Optional(
        Type.Object(
          {
            global: Type.Optional(
              Type.Boolean({
                description: 'If set to true the user will be able to build any app in the system.',
              }),
            ),
          },
          {
            description:
              'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
          },
        ),
      ),
      admin: Type.Optional(
        Type.Object(
          {
            global: Type.Optional(
              Type.Boolean({
                description: 'If set to true the user will be able to administrate the system.',
              }),
            ),
          },
          {
            description:
              'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
          },
        ),
      ),
      roles: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({
            description:
              'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
          }),
          {
            description:
              'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
          },
        ),
      ),
      userGroups: Type.Optional(
        Type.Array(Type.String({ pattern: '^gr_' }), {
          uniqueItems: true,
          description: 'The IDs of the groups the user belongs to.',
        }),
      ),
      _id: Type.String({ description: 'The ID of the user.' }),
    }),
  },
  { ref: 'userOutput' },
)

export type UserOutput = Static<typeof UserOutputSchema>

export const UserSearchSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        email: Type.String({ description: 'The email address of the user, this must be unique.' }),
        password: Type.Optional(
          Type.String({
            description:
              'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
          }),
        ),
        status: Type.Optional(
          Type.Literal('active', { description: 'The status of the user, if they are active.' }),
        ),
        firstName: Type.Optional(Type.String({ description: 'The first name of the user' })),
        lastName: Type.Optional(Type.String({ description: 'The last name of the user' })),
        forceResetPassword: Type.Optional(
          Type.Boolean({
            description: 'If set to true forces the user to reset their password on first login.',
          }),
        ),
        builder: Type.Optional(
          Type.Object(
            {
              global: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to true the user will be able to build any app in the system.',
                }),
              ),
            },
            {
              description:
                'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
            },
          ),
        ),
        admin: Type.Optional(
          Type.Object(
            {
              global: Type.Optional(
                Type.Boolean({
                  description: 'If set to true the user will be able to administrate the system.',
                }),
              ),
            },
            {
              description:
                'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
            },
          ),
        ),
        roles: Type.Optional(
          Type.Record(
            Type.String(),
            Type.String({
              description:
                'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
            }),
            {
              description:
                'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
            },
          ),
        ),
        userGroups: Type.Optional(
          Type.Array(Type.String({ pattern: '^gr_' }), {
            uniqueItems: true,
            description: 'The IDs of the groups the user belongs to.',
          }),
        ),
        _id: Type.String({ description: 'The ID of the user.' }),
      }),
    ),
  },
  { ref: 'userSearch' },
)

export type UserSearch = Static<typeof UserSearchSchema>

export const RowSearchSchema = Type.Object(
  {
    query: Type.Object({
      allOr: Type.Optional(
        Type.Boolean({
          description:
            'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
        }),
      ),
      string: Type.Optional(
        Type.Record(
          Type.String(),
          Type.String({ description: 'The value to search for in the column.' }),
          {
            description:
              'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
            examples: [{ columnName1: 'value', columnName2: 'value' }],
          },
        ),
      ),
      fuzzy: Type.Optional(
        Type.Object(
          {},
          {
            description:
              "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
          },
        ),
      ),
      range: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
            examples: [{ columnName1: { low: 10, high: 20 } }],
          },
        ),
      ),
      equal: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Searches for rows that have a column value that is exactly the value set.',
          },
        ),
      ),
      notEqual: Type.Optional(
        Type.Object(
          {},
          {
            description: 'Searches for any row which does not contain the specified column value.',
          },
        ),
      ),
      empty: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
            examples: [{ columnName1: '' }],
          },
        ),
      ),
      notEmpty: Type.Optional(
        Type.Object({}, { description: 'Searches for rows which have the specified column.' }),
      ),
      oneOf: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
          },
        ),
      ),
      contains: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
            examples: [{ arrayColumn: ['a', 'b'] }],
          },
        ),
      ),
      notContains: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
            examples: [{ arrayColumn: ['a', 'b'] }],
          },
        ),
      ),
      containsAny: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
            examples: [{ arrayColumn: ['a', 'b'] }],
          },
        ),
      ),
    }),
    paginate: Type.Optional(
      Type.Boolean({ description: 'Enables pagination, by default this is disabled.' }),
    ),
    bookmark: Type.Optional(
      Type.Union([Type.String(), Type.Integer()], {
        description:
          'If retrieving another page, the bookmark from the previous request must be supplied.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
      }),
    ),
    sort: Type.Optional(
      Type.Object(
        {
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              description: 'The order of the sort, by default this is ascending.',
            }),
          ),
          column: Type.Optional(
            Type.String({
              description: 'The name of the column by which the rows will be sorted.',
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('string'), Type.Literal('number')], {
              description:
                'Defines whether the column should be treated as a string or as numbers when sorting.',
            }),
          ),
        },
        { description: 'A set of parameters describing the sort behaviour of the search.' },
      ),
    ),
  },
  { ref: 'rowSearch' },
)

export type RowSearch = Static<typeof RowSearchSchema>

export const NameSearchSchema = Type.Object(
  {
    name: Type.String({
      description:
        'The name to be used when searching - this will be used in a case insensitive starts with match.',
    }),
  },
  { ref: 'nameSearch' },
)

export type NameSearch = Static<typeof NameSearchSchema>

export const RolesAssignSchema = Type.Object(
  {
    appBuilder: Type.Optional(
      Type.Object(
        {
          appId: Type.String({
            description: 'The app that the users should have app builder privileges granted for.',
          }),
        },
        { description: 'Allow setting users to builders per app.' },
      ),
    ),
    builder: Type.Optional(
      Type.Boolean({
        description: 'Add/remove global builder permissions from the list of users.',
      }),
    ),
    admin: Type.Optional(
      Type.Boolean({ description: 'Add/remove global admin permissions from the list of users.' }),
    ),
    role: Type.Optional(
      Type.Object(
        {
          roleId: Type.String({
            description: 'The role ID, such as BASIC, ADMIN or a custom role ID.',
          }),
          appId: Type.String({ description: 'The app that the role relates to.' }),
        },
        { description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' },
      ),
    ),
    userIds: Type.Array(Type.String(), {
      description: 'The user IDs to be updated to add/remove the specified roles.',
    }),
  },
  { ref: 'rolesAssign' },
)

export type RolesAssign = Static<typeof RolesAssignSchema>

export const RolesUnAssignSchema = Type.Object(
  {
    appBuilder: Type.Optional(
      Type.Object(
        {
          appId: Type.String({
            description: 'The app that the users should have app builder privileges granted for.',
          }),
        },
        { description: 'Allow setting users to builders per app.' },
      ),
    ),
    builder: Type.Optional(
      Type.Boolean({
        description: 'Add/remove global builder permissions from the list of users.',
      }),
    ),
    admin: Type.Optional(
      Type.Boolean({ description: 'Add/remove global admin permissions from the list of users.' }),
    ),
    role: Type.Optional(
      Type.Object(
        {
          roleId: Type.String({
            description: 'The role ID, such as BASIC, ADMIN or a custom role ID.',
          }),
          appId: Type.String({ description: 'The app that the role relates to.' }),
        },
        { description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' },
      ),
    ),
    userIds: Type.Array(Type.String(), {
      description: 'The user IDs to be updated to add/remove the specified roles.',
    }),
  },
  { ref: 'rolesUnAssign' },
)

export type RolesUnAssign = Static<typeof RolesUnAssignSchema>

export const RolesOutputSchema = Type.Object(
  {
    data: Type.Object({
      userIds: Type.Array(Type.String(), { description: "The updated users' IDs" }),
    }),
  },
  { ref: 'rolesOutput' },
)

export type RolesOutput = Static<typeof RolesOutputSchema>

export const ViewSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the view.' }),
    tableId: Type.String({ description: 'The ID of the table this view is based on.' }),
    type: Type.Optional(
      Type.Literal('calculation', {
        description: 'The type of view - standard (empty value) or calculation.',
      }),
    ),
    primaryDisplay: Type.Optional(
      Type.String({
        description:
          'A column used to display rows from this view - usually used when rendered in tables.',
      }),
    ),
    query: Type.Optional(
      Type.Object(
        {
          logicalOperator: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('any')], {
              description:
                'When using groups this defines whether all of the filters must match, or only one of them.',
            }),
          ),
          onEmptyFilter: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('none')], {
              description: 'If no filters match, should the view return all rows, or no rows.',
            }),
          ),
          groups: Type.Optional(
            Type.Array(
              Type.Object({
                logicalOperator: Type.Optional(
                  Type.Union([Type.Literal('all'), Type.Literal('any')], {
                    description:
                      'When using groups this defines whether all of the filters must match, or only one of them.',
                  }),
                ),
                filters: Type.Optional(
                  Type.Array(
                    Type.Object({
                      operator: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('equal'),
                            Type.Literal('notEqual'),
                            Type.Literal('empty'),
                            Type.Literal('notEmpty'),
                            Type.Literal('fuzzy'),
                            Type.Literal('string'),
                            Type.Literal('contains'),
                            Type.Literal('notContains'),
                            Type.Literal('containsAny'),
                            Type.Literal('oneOf'),
                            Type.Literal('notOneOf'),
                            Type.Literal('range'),
                          ],
                          { description: 'The type of search operation which is being performed.' },
                        ),
                      ),
                      field: Type.Optional(
                        Type.String({
                          description: 'The field in the view to perform the search on.',
                        }),
                      ),
                      value: Type.Optional(
                        Type.Union(
                          [
                            Type.String(),
                            Type.Number(),
                            Type.Boolean(),
                            Type.Object({}),
                            Type.Array(Type.Any()),
                          ],
                          {
                            description:
                              'The value to search for - the type will depend on the operator in use.',
                          },
                        ),
                      ),
                    }),
                    { description: 'A list of filters to apply' },
                  ),
                ),
                groups: Type.Optional(
                  Type.Array(
                    Type.Object({
                      logicalOperator: Type.Optional(
                        Type.Union([Type.Literal('all'), Type.Literal('any')], {
                          description:
                            'When using groups this defines whether all of the filters must match, or only one of them.',
                        }),
                      ),
                      filters: Type.Optional(
                        Type.Array(
                          Type.Object({
                            operator: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('equal'),
                                  Type.Literal('notEqual'),
                                  Type.Literal('empty'),
                                  Type.Literal('notEmpty'),
                                  Type.Literal('fuzzy'),
                                  Type.Literal('string'),
                                  Type.Literal('contains'),
                                  Type.Literal('notContains'),
                                  Type.Literal('containsAny'),
                                  Type.Literal('oneOf'),
                                  Type.Literal('notOneOf'),
                                  Type.Literal('range'),
                                ],
                                {
                                  description:
                                    'The type of search operation which is being performed.',
                                },
                              ),
                            ),
                            field: Type.Optional(
                              Type.String({
                                description: 'The field in the view to perform the search on.',
                              }),
                            ),
                            value: Type.Optional(
                              Type.Union(
                                [
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                  Type.Object({}),
                                  Type.Array(Type.Any()),
                                ],
                                {
                                  description:
                                    'The value to search for - the type will depend on the operator in use.',
                                },
                              ),
                            ),
                          }),
                          { description: 'A list of filters to apply' },
                        ),
                      ),
                    }),
                    { description: 'A grouping of filters to be applied.' },
                  ),
                ),
              }),
              { description: 'A grouping of filters to be applied.' },
            ),
          ),
        },
        { description: 'Search parameters for view' },
      ),
    ),
    sort: Type.Optional(
      Type.Union([
        Type.Object({
          field: Type.String({ description: 'The field from the table/view schema to sort on.' }),
          order: Type.Optional(
            Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
              description: 'The order in which to sort.',
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('string'), Type.Literal('number')], {
              description: 'The type of sort to perform (by number, or by alphabetically).',
            }),
          ),
        }),
        Type.Array(
          Type.Object({
            field: Type.String({ description: 'The field from the table/view schema to sort on.' }),
            order: Type.Optional(
              Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
                description: 'The order in which to sort.',
              }),
            ),
            type: Type.Optional(
              Type.Union([Type.Literal('string'), Type.Literal('number')], {
                description: 'The type of sort to perform (by number, or by alphabetically).',
              }),
            ),
          }),
        ),
      ]),
    ),
    schema: Type.Record(
      Type.String(),
      Type.Union([
        Type.Object({
          visible: Type.Optional(
            Type.Boolean({
              description:
                'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
            }),
          ),
          readonly: Type.Optional(
            Type.Boolean({
              description:
                "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
            }),
          ),
          order: Type.Optional(
            Type.Integer({
              description:
                'A number defining where the column shows up in tables, lowest being first.',
            }),
          ),
          width: Type.Optional(
            Type.Integer({
              description:
                'A width for the column, defined in pixels - this affects rendering in tables.',
            }),
          ),
          column: Type.Optional(
            Type.Array(Type.Object({ readonly: Type.Optional(Type.Boolean()) }), {
              description:
                'If this is a relationship column, we can set the columns we wish to include',
            }),
          ),
        }),
        Type.Object({
          calculationType: Type.Optional(
            Type.Union(
              [
                Type.Literal('sum'),
                Type.Literal('avg'),
                Type.Literal('count'),
                Type.Literal('min'),
                Type.Literal('max'),
              ],
              {
                description:
                  'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
              },
            ),
          ),
          field: Type.Optional(
            Type.String({ description: 'The field from the table to perform the calculation on.' }),
          ),
          distinct: Type.Optional(
            Type.Boolean({
              description:
                'Can be used in tandem with the count calculation type, to count unique entries.',
            }),
          ),
        }),
      ]),
    ),
  },
  { ref: 'view', description: 'The view to be created/updated.' },
)

export type View = Static<typeof ViewSchema>

export const ViewOutputSchema = Type.Object(
  {
    data: Type.Object(
      {
        name: Type.String({ description: 'The name of the view.' }),
        tableId: Type.String({ description: 'The ID of the table this view is based on.' }),
        type: Type.Optional(
          Type.Literal('calculation', {
            description: 'The type of view - standard (empty value) or calculation.',
          }),
        ),
        primaryDisplay: Type.Optional(
          Type.String({
            description:
              'A column used to display rows from this view - usually used when rendered in tables.',
          }),
        ),
        query: Type.Optional(
          Type.Object(
            {
              logicalOperator: Type.Optional(
                Type.Union([Type.Literal('all'), Type.Literal('any')], {
                  description:
                    'When using groups this defines whether all of the filters must match, or only one of them.',
                }),
              ),
              onEmptyFilter: Type.Optional(
                Type.Union([Type.Literal('all'), Type.Literal('none')], {
                  description: 'If no filters match, should the view return all rows, or no rows.',
                }),
              ),
              groups: Type.Optional(
                Type.Array(
                  Type.Object({
                    logicalOperator: Type.Optional(
                      Type.Union([Type.Literal('all'), Type.Literal('any')], {
                        description:
                          'When using groups this defines whether all of the filters must match, or only one of them.',
                      }),
                    ),
                    filters: Type.Optional(
                      Type.Array(
                        Type.Object({
                          operator: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('equal'),
                                Type.Literal('notEqual'),
                                Type.Literal('empty'),
                                Type.Literal('notEmpty'),
                                Type.Literal('fuzzy'),
                                Type.Literal('string'),
                                Type.Literal('contains'),
                                Type.Literal('notContains'),
                                Type.Literal('containsAny'),
                                Type.Literal('oneOf'),
                                Type.Literal('notOneOf'),
                                Type.Literal('range'),
                              ],
                              {
                                description:
                                  'The type of search operation which is being performed.',
                              },
                            ),
                          ),
                          field: Type.Optional(
                            Type.String({
                              description: 'The field in the view to perform the search on.',
                            }),
                          ),
                          value: Type.Optional(
                            Type.Union(
                              [
                                Type.String(),
                                Type.Number(),
                                Type.Boolean(),
                                Type.Object({}),
                                Type.Array(Type.Any()),
                              ],
                              {
                                description:
                                  'The value to search for - the type will depend on the operator in use.',
                              },
                            ),
                          ),
                        }),
                        { description: 'A list of filters to apply' },
                      ),
                    ),
                    groups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          logicalOperator: Type.Optional(
                            Type.Union([Type.Literal('all'), Type.Literal('any')], {
                              description:
                                'When using groups this defines whether all of the filters must match, or only one of them.',
                            }),
                          ),
                          filters: Type.Optional(
                            Type.Array(
                              Type.Object({
                                operator: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('equal'),
                                      Type.Literal('notEqual'),
                                      Type.Literal('empty'),
                                      Type.Literal('notEmpty'),
                                      Type.Literal('fuzzy'),
                                      Type.Literal('string'),
                                      Type.Literal('contains'),
                                      Type.Literal('notContains'),
                                      Type.Literal('containsAny'),
                                      Type.Literal('oneOf'),
                                      Type.Literal('notOneOf'),
                                      Type.Literal('range'),
                                    ],
                                    {
                                      description:
                                        'The type of search operation which is being performed.',
                                    },
                                  ),
                                ),
                                field: Type.Optional(
                                  Type.String({
                                    description: 'The field in the view to perform the search on.',
                                  }),
                                ),
                                value: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.String(),
                                      Type.Number(),
                                      Type.Boolean(),
                                      Type.Object({}),
                                      Type.Array(Type.Any()),
                                    ],
                                    {
                                      description:
                                        'The value to search for - the type will depend on the operator in use.',
                                    },
                                  ),
                                ),
                              }),
                              { description: 'A list of filters to apply' },
                            ),
                          ),
                        }),
                        { description: 'A grouping of filters to be applied.' },
                      ),
                    ),
                  }),
                  { description: 'A grouping of filters to be applied.' },
                ),
              ),
            },
            { description: 'Search parameters for view' },
          ),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Object({
              field: Type.String({
                description: 'The field from the table/view schema to sort on.',
              }),
              order: Type.Optional(
                Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
                  description: 'The order in which to sort.',
                }),
              ),
              type: Type.Optional(
                Type.Union([Type.Literal('string'), Type.Literal('number')], {
                  description: 'The type of sort to perform (by number, or by alphabetically).',
                }),
              ),
            }),
            Type.Array(
              Type.Object({
                field: Type.String({
                  description: 'The field from the table/view schema to sort on.',
                }),
                order: Type.Optional(
                  Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
                    description: 'The order in which to sort.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('string'), Type.Literal('number')], {
                    description: 'The type of sort to perform (by number, or by alphabetically).',
                  }),
                ),
              }),
            ),
          ]),
        ),
        schema: Type.Record(
          Type.String(),
          Type.Union([
            Type.Object({
              visible: Type.Optional(
                Type.Boolean({
                  description:
                    'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                }),
              ),
              readonly: Type.Optional(
                Type.Boolean({
                  description:
                    "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                }),
              ),
              order: Type.Optional(
                Type.Integer({
                  description:
                    'A number defining where the column shows up in tables, lowest being first.',
                }),
              ),
              width: Type.Optional(
                Type.Integer({
                  description:
                    'A width for the column, defined in pixels - this affects rendering in tables.',
                }),
              ),
              column: Type.Optional(
                Type.Array(Type.Object({ readonly: Type.Optional(Type.Boolean()) }), {
                  description:
                    'If this is a relationship column, we can set the columns we wish to include',
                }),
              ),
            }),
            Type.Object({
              calculationType: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('sum'),
                    Type.Literal('avg'),
                    Type.Literal('count'),
                    Type.Literal('min'),
                    Type.Literal('max'),
                  ],
                  {
                    description:
                      'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                  },
                ),
              ),
              field: Type.Optional(
                Type.String({
                  description: 'The field from the table to perform the calculation on.',
                }),
              ),
              distinct: Type.Optional(
                Type.Boolean({
                  description:
                    'Can be used in tandem with the count calculation type, to count unique entries.',
                }),
              ),
            }),
          ]),
        ),
        id: Type.String({ description: 'The ID of the view.' }),
      },
      { description: 'The view to be created/updated.' },
    ),
  },
  { ref: 'viewOutput' },
)

export type ViewOutput = Static<typeof ViewOutputSchema>

export const ViewSearchSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object(
        {
          name: Type.String({ description: 'The name of the view.' }),
          tableId: Type.String({ description: 'The ID of the table this view is based on.' }),
          type: Type.Optional(
            Type.Literal('calculation', {
              description: 'The type of view - standard (empty value) or calculation.',
            }),
          ),
          primaryDisplay: Type.Optional(
            Type.String({
              description:
                'A column used to display rows from this view - usually used when rendered in tables.',
            }),
          ),
          query: Type.Optional(
            Type.Object(
              {
                logicalOperator: Type.Optional(
                  Type.Union([Type.Literal('all'), Type.Literal('any')], {
                    description:
                      'When using groups this defines whether all of the filters must match, or only one of them.',
                  }),
                ),
                onEmptyFilter: Type.Optional(
                  Type.Union([Type.Literal('all'), Type.Literal('none')], {
                    description:
                      'If no filters match, should the view return all rows, or no rows.',
                  }),
                ),
                groups: Type.Optional(
                  Type.Array(
                    Type.Object({
                      logicalOperator: Type.Optional(
                        Type.Union([Type.Literal('all'), Type.Literal('any')], {
                          description:
                            'When using groups this defines whether all of the filters must match, or only one of them.',
                        }),
                      ),
                      filters: Type.Optional(
                        Type.Array(
                          Type.Object({
                            operator: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('equal'),
                                  Type.Literal('notEqual'),
                                  Type.Literal('empty'),
                                  Type.Literal('notEmpty'),
                                  Type.Literal('fuzzy'),
                                  Type.Literal('string'),
                                  Type.Literal('contains'),
                                  Type.Literal('notContains'),
                                  Type.Literal('containsAny'),
                                  Type.Literal('oneOf'),
                                  Type.Literal('notOneOf'),
                                  Type.Literal('range'),
                                ],
                                {
                                  description:
                                    'The type of search operation which is being performed.',
                                },
                              ),
                            ),
                            field: Type.Optional(
                              Type.String({
                                description: 'The field in the view to perform the search on.',
                              }),
                            ),
                            value: Type.Optional(
                              Type.Union(
                                [
                                  Type.String(),
                                  Type.Number(),
                                  Type.Boolean(),
                                  Type.Object({}),
                                  Type.Array(Type.Any()),
                                ],
                                {
                                  description:
                                    'The value to search for - the type will depend on the operator in use.',
                                },
                              ),
                            ),
                          }),
                          { description: 'A list of filters to apply' },
                        ),
                      ),
                      groups: Type.Optional(
                        Type.Array(
                          Type.Object({
                            logicalOperator: Type.Optional(
                              Type.Union([Type.Literal('all'), Type.Literal('any')], {
                                description:
                                  'When using groups this defines whether all of the filters must match, or only one of them.',
                              }),
                            ),
                            filters: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  operator: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('equal'),
                                        Type.Literal('notEqual'),
                                        Type.Literal('empty'),
                                        Type.Literal('notEmpty'),
                                        Type.Literal('fuzzy'),
                                        Type.Literal('string'),
                                        Type.Literal('contains'),
                                        Type.Literal('notContains'),
                                        Type.Literal('containsAny'),
                                        Type.Literal('oneOf'),
                                        Type.Literal('notOneOf'),
                                        Type.Literal('range'),
                                      ],
                                      {
                                        description:
                                          'The type of search operation which is being performed.',
                                      },
                                    ),
                                  ),
                                  field: Type.Optional(
                                    Type.String({
                                      description:
                                        'The field in the view to perform the search on.',
                                    }),
                                  ),
                                  value: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.String(),
                                        Type.Number(),
                                        Type.Boolean(),
                                        Type.Object({}),
                                        Type.Array(Type.Any()),
                                      ],
                                      {
                                        description:
                                          'The value to search for - the type will depend on the operator in use.',
                                      },
                                    ),
                                  ),
                                }),
                                { description: 'A list of filters to apply' },
                              ),
                            ),
                          }),
                          { description: 'A grouping of filters to be applied.' },
                        ),
                      ),
                    }),
                    { description: 'A grouping of filters to be applied.' },
                  ),
                ),
              },
              { description: 'Search parameters for view' },
            ),
          ),
          sort: Type.Optional(
            Type.Union([
              Type.Object({
                field: Type.String({
                  description: 'The field from the table/view schema to sort on.',
                }),
                order: Type.Optional(
                  Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
                    description: 'The order in which to sort.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('string'), Type.Literal('number')], {
                    description: 'The type of sort to perform (by number, or by alphabetically).',
                  }),
                ),
              }),
              Type.Array(
                Type.Object({
                  field: Type.String({
                    description: 'The field from the table/view schema to sort on.',
                  }),
                  order: Type.Optional(
                    Type.Union([Type.Literal('ascending'), Type.Literal('descending')], {
                      description: 'The order in which to sort.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union([Type.Literal('string'), Type.Literal('number')], {
                      description: 'The type of sort to perform (by number, or by alphabetically).',
                    }),
                  ),
                }),
              ),
            ]),
          ),
          schema: Type.Record(
            Type.String(),
            Type.Union([
              Type.Object({
                visible: Type.Optional(
                  Type.Boolean({
                    description:
                      'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                  }),
                ),
                readonly: Type.Optional(
                  Type.Boolean({
                    description:
                      "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                  }),
                ),
                order: Type.Optional(
                  Type.Integer({
                    description:
                      'A number defining where the column shows up in tables, lowest being first.',
                  }),
                ),
                width: Type.Optional(
                  Type.Integer({
                    description:
                      'A width for the column, defined in pixels - this affects rendering in tables.',
                  }),
                ),
                column: Type.Optional(
                  Type.Array(Type.Object({ readonly: Type.Optional(Type.Boolean()) }), {
                    description:
                      'If this is a relationship column, we can set the columns we wish to include',
                  }),
                ),
              }),
              Type.Object({
                calculationType: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('sum'),
                      Type.Literal('avg'),
                      Type.Literal('count'),
                      Type.Literal('min'),
                      Type.Literal('max'),
                    ],
                    {
                      description:
                        'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                    },
                  ),
                ),
                field: Type.Optional(
                  Type.String({
                    description: 'The field from the table to perform the calculation on.',
                  }),
                ),
                distinct: Type.Optional(
                  Type.Boolean({
                    description:
                      'Can be used in tandem with the count calculation type, to count unique entries.',
                  }),
                ),
              }),
            ]),
          ),
          id: Type.String({ description: 'The ID of the view.' }),
        },
        { description: 'The view to be created/updated.' },
      ),
    ),
  },
  { ref: 'viewSearch' },
)

export type ViewSearch = Static<typeof ViewSearchSchema>

export const UserGroupListSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        _id: Type.String({ description: "The group ID to use in a user's userGroups array." }),
        name: Type.String({ description: "The group's name." }),
        isDefault: Type.Boolean({
          description: 'Whether new users are automatically assigned to this group.',
        }),
        managedByScim: Type.Boolean({
          description:
            'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
        }),
      }),
    ),
  },
  { ref: 'userGroupList' },
)

export type UserGroupList = Static<typeof UserGroupListSchema>

export const AppIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '{{appId}}' }))),
)
export const AppIdUrlParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '{{appId}}' }))),
)
export const QueryIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RowIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TableIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ViewIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkspaceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '{{workspaceId}}' }))),
)

export const ApiKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'x-budibase-api-key',
  description:
    "Your individual API key. Requests that specify a workspace require builder or global admin access. Requests without a workspace use the endpoint's existing permissions.",
}

export const ApplicationExample = {
  value: {
    data: {
      _id: 'app_metadata',
      appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
      version: '1.0.58-alpha.0',
      name: 'App name',
      url: '/url',
      tenantId: 'default',
      updatedAt: '2022-02-22T13:00:54.035Z',
      createdAt: '2022-02-11T18:02:26.961Z',
      status: 'development',
    },
  },
}
export const ApplicationsExample = {
  value: {
    data: [
      {
        _id: 'app_metadata',
        appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
        version: '1.0.58-alpha.0',
        name: 'App name',
        url: '/url',
        tenantId: 'default',
        updatedAt: '2022-02-22T13:00:54.035Z',
        createdAt: '2022-02-11T18:02:26.961Z',
        status: 'development',
      },
    ],
  },
}
export const WorkspaceExample = {
  value: {
    data: {
      _id: 'app_metadata',
      appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
      version: '1.0.58-alpha.0',
      name: 'App name',
      url: '/url',
      tenantId: 'default',
      updatedAt: '2022-02-22T13:00:54.035Z',
      createdAt: '2022-02-11T18:02:26.961Z',
      status: 'development',
    },
  },
}
export const WorkspacesExample = {
  value: {
    data: [
      {
        _id: 'app_metadata',
        appId: 'app_dev_957b12f943d348faa61db7e18e088d0f',
        version: '1.0.58-alpha.0',
        name: 'App name',
        url: '/url',
        tenantId: 'default',
        updatedAt: '2022-02-22T13:00:54.035Z',
        createdAt: '2022-02-11T18:02:26.961Z',
        status: 'development',
      },
    ],
  },
}
export const DeploymentOutputExample = {
  value: {
    data: { _id: 'ef12381f934b4f129675cdbb76eff3c2', status: 'SUCCESS', appUrl: '/app-url' },
  },
}
export const InputRowExample = {
  value: {
    _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
    type: 'row',
    tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
    name: 'Mike',
    age: 30,
    relationship: ['ro_ta_...'],
  },
}
export const RowExample = {
  value: {
    data: {
      _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
      type: 'row',
      tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
      name: 'Mike',
      age: 30,
      relationship: [{ primaryDisplay: 'Joe', _id: 'ro_ta_...' }],
    },
  },
}
export const EnrichedRowExample = {
  value: {
    data: {
      _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
      name: 'eg',
      tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
      type: 'row',
      relationship: [
        {
          _id: 'ro_ta_users_us_8f3d717147d74d759d8cef5b6712062f',
          name: 'Joe',
          tableId: 'ta_users',
          internal: [
            {
              _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
              primaryDisplay: 'eg',
            },
          ],
        },
      ],
    },
  },
}
export const RowsExample = {
  value: {
    data: [
      {
        _id: 'ro_ta_5b1649e42a5b41dea4ef7742a36a7a70_e6dc7e38cf1343b2b56760265201cda4',
        type: 'row',
        tableId: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
        name: 'Mike',
        age: 30,
        relationship: [{ primaryDisplay: 'Joe', _id: 'ro_ta_...' }],
      },
    ],
    hasNextPage: true,
    bookmark: 10,
  },
}
export const TableExample = {
  value: {
    data: {
      _id: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
      name: 'People',
      schema: {
        name: { type: 'string', name: 'name' },
        age: { type: 'number', name: 'age' },
        relationship: {
          type: 'link',
          name: 'relationship',
          tableId: 'ta_...',
          fieldName: 'relatedColumn',
          relationshipType: 'many-to-many',
        },
      },
    },
  },
}
export const TablesExample = {
  value: {
    data: [
      {
        _id: 'ta_5b1649e42a5b41dea4ef7742a36a7a70',
        name: 'People',
        schema: {
          name: { type: 'string', name: 'name' },
          age: { type: 'number', name: 'age' },
          relationship: {
            type: 'link',
            name: 'relationship',
            tableId: 'ta_...',
            fieldName: 'relatedColumn',
            relationshipType: 'many-to-many',
          },
        },
      },
    ],
  },
}
export const QueryExample = {
  value: {
    data: {
      _id: 'query_datasource_plus_4d8be0c506b9465daf4bf84d890fdab6_454854487c574d45bc4029b1e153219e',
      datasourceId: 'datasource_plus_4d8be0c506b9465daf4bf84d890fdab6',
      parameters: [],
      fields: { sql: 'select * from persons' },
      queryVerb: 'read',
      name: 'Help',
      schema: {
        personid: { name: 'personid', type: 'string' },
        lastname: { name: 'lastname', type: 'string' },
        firstname: { name: 'firstname', type: 'string' },
        address: { name: 'address', type: 'string' },
        city: { name: 'city', type: 'string' },
      },
      transformer: 'return data',
      readable: true,
    },
  },
}
export const QueriesExample = {
  value: {
    data: [
      {
        _id: 'query_datasource_plus_4d8be0c506b9465daf4bf84d890fdab6_454854487c574d45bc4029b1e153219e',
        datasourceId: 'datasource_plus_4d8be0c506b9465daf4bf84d890fdab6',
        parameters: [],
        fields: { sql: 'select * from persons' },
        queryVerb: 'read',
        name: 'Help',
        schema: {
          personid: { name: 'personid', type: 'string' },
          lastname: { name: 'lastname', type: 'string' },
          firstname: { name: 'firstname', type: 'string' },
          address: { name: 'address', type: 'string' },
          city: { name: 'city', type: 'string' },
        },
        transformer: 'return data',
        readable: true,
      },
    ],
  },
}
export const RestResponseExample = {
  value: {
    data: [{ value: "<html lang='en-GB'></html>" }],
    pagination: { cursor: '2' },
    raw: "<html lang='en-GB'></html>",
    headers: { 'content-type': 'text/html; charset=ISO-8859-1' },
  },
}
export const SqlResponseExample = {
  value: {
    data: [
      {
        personid: 1,
        lastname: 'Hughes',
        firstname: 'Mike',
        address: '123 Fake Street',
        city: 'Belfast',
      },
      {
        personid: 2,
        lastname: 'Smith',
        firstname: 'John',
        address: '64 Updown Road',
        city: 'Dublin',
      },
    ],
  },
}
export const UserExample = {
  value: {
    data: {
      _id: 'us_693a73206518477283a8d5ae31103252',
      email: 'test@example.com',
      roles: { app_957b12f943d348faa61db7e18e088d0f: 'BASIC' },
      builder: { global: false },
      admin: { global: true },
      tenantId: 'default',
      status: 'active',
      budibaseAccess: true,
      csrfToken: '9c70291d-7137-48f9-9166-99ab5473a3d4',
      userId: 'us_693a73206518477283a8d5ae31103252',
      roleId: 'ADMIN',
      role: { _id: 'ADMIN', name: 'Admin', permissionId: 'admin', inherits: 'POWER' },
    },
  },
}
export const UsersExample = {
  value: {
    data: [
      {
        _id: 'us_693a73206518477283a8d5ae31103252',
        email: 'test@example.com',
        roles: { app_957b12f943d348faa61db7e18e088d0f: 'BASIC' },
        builder: { global: false },
        admin: { global: true },
        tenantId: 'default',
        status: 'active',
        budibaseAccess: true,
        csrfToken: '9c70291d-7137-48f9-9166-99ab5473a3d4',
        userId: 'us_693a73206518477283a8d5ae31103252',
        roleId: 'ADMIN',
        role: { _id: 'ADMIN', name: 'Admin', permissionId: 'admin', inherits: 'POWER' },
      },
    ],
  },
}
export const MetricsExample = {
  value:
    '# HELP budibase_os_uptime Time in seconds that the host operating system has been up.\n# TYPE budibase_os_uptime counter\nbudibase_os_uptime 54958\n# HELP budibase_os_free_mem Bytes of memory free for usage on the host operating system.\n# TYPE budibase_os_free_mem gauge\nbudibase_os_free_mem 804507648\n# HELP budibase_os_total_mem Total bytes of memory on the host operating system.\n# TYPE budibase_os_total_mem gauge\nbudibase_os_total_mem 16742404096\n# HELP budibase_os_used_mem Total bytes of memory in use on the host operating system.\n# TYPE budibase_os_used_mem gauge\nbudibase_os_used_mem 15937896448\n# HELP budibase_os_load1 Host operating system load average.\n# TYPE budibase_os_load1 gauge\nbudibase_os_load1 1.91\n# HELP budibase_os_load5 Host operating system load average.\n# TYPE budibase_os_load5 gauge\nbudibase_os_load5 1.75\n# HELP budibase_os_load15 Host operating system load average.\n# TYPE budibase_os_load15 gauge\nbudibase_os_load15 1.56\n# HELP budibase_tenant_user_count The number of users created.\n# TYPE budibase_tenant_user_count gauge\nbudibase_tenant_user_count 1\n# HELP budibase_tenant_app_count The number of apps created by a user.\n# TYPE budibase_tenant_app_count gauge\nbudibase_tenant_app_count 2\n# HELP budibase_tenant_production_app_count The number of apps a user has published.\n# TYPE budibase_tenant_production_app_count gauge\nbudibase_tenant_production_app_count 1\n# HELP budibase_tenant_dev_app_count The number of apps a user has unpublished in development.\n# TYPE budibase_tenant_dev_app_count gauge\nbudibase_tenant_dev_app_count 1\n# HELP budibase_tenant_db_count The number of couchdb databases including global tables such as _users.\n# TYPE budibase_tenant_db_count gauge\nbudibase_tenant_db_count 3\n# HELP budibase_quota_usage_apps The number of apps created.\n# TYPE budibase_quota_usage_apps gauge\nbudibase_quota_usage_apps 1\n# HELP budibase_quota_limit_apps The limit on the number of apps that can be created.\n# TYPE budibase_quota_limit_apps gauge\nbudibase_quota_limit_apps 9007199254740991\n# HELP budibase_quota_usage_rows The number of database rows used from the quota.\n# TYPE budibase_quota_usage_rows gauge\nbudibase_quota_usage_rows 0\n# HELP budibase_quota_limit_rows The limit on the number of rows that can be created.\n# TYPE budibase_quota_limit_rows gauge\nbudibase_quota_limit_rows 9007199254740991\n# HELP budibase_quota_usage_plugins The number of plugins in use.\n# TYPE budibase_quota_usage_plugins gauge\nbudibase_quota_usage_plugins 0\n# HELP budibase_quota_limit_plugins The limit on the number of plugins that can be created.\n# TYPE budibase_quota_limit_plugins gauge\nbudibase_quota_limit_plugins 9007199254740991\n# HELP budibase_quota_usage_user_groups The number of user groups created.\n# TYPE budibase_quota_usage_user_groups gauge\nbudibase_quota_usage_user_groups 0\n# HELP budibase_quota_limit_user_groups The limit on the number of user groups that can be created.\n# TYPE budibase_quota_limit_user_groups gauge\nbudibase_quota_limit_user_groups 9007199254740991\n# HELP budibase_quota_usage_queries The number of queries used in the current month.\n# TYPE budibase_quota_usage_queries gauge\nbudibase_quota_usage_queries 0\n# HELP budibase_quota_limit_queries The limit on the number of queries for the current month.\n# TYPE budibase_quota_limit_queries gauge\nbudibase_quota_limit_queries 9007199254740991\n# HELP budibase_quota_usage_automations The number of automations used in the current month.\n# TYPE budibase_quota_usage_automations gauge\nbudibase_quota_usage_automations 0\n# HELP budibase_quota_limit_automations The limit on the number of automations that can be created.\n# TYPE budibase_quota_limit_automations gauge\nbudibase_quota_limit_automations 9007199254740991\n',
}
export const ViewExample = {
  value: {
    data: {
      name: 'peopleView',
      tableId: 'ta_896a325f7e8147d2a2cda93c5d236511',
      schema: {
        name: { visible: true, readonly: false, order: 1, width: 300 },
        age: { visible: true, readonly: true, order: 2, width: 200 },
        salary: { visible: false, readonly: false },
      },
      query: {
        logicalOperator: 'all',
        onEmptyFilter: 'none',
        groups: [
          {
            logicalOperator: 'any',
            filters: [
              { operator: 'string', field: 'name', value: 'John' },
              { operator: 'range', field: 'age', value: { low: 18, high: 100 } },
            ],
          },
        ],
      },
      primaryDisplay: 'name',
    },
  },
}
export const ViewsExample = {
  value: {
    data: [
      {
        name: 'peopleView',
        tableId: 'ta_896a325f7e8147d2a2cda93c5d236511',
        schema: {
          name: { visible: true, readonly: false, order: 1, width: 300 },
          age: { visible: true, readonly: true, order: 2, width: 200 },
          salary: { visible: false, readonly: false },
        },
        query: {
          logicalOperator: 'all',
          onEmptyFilter: 'none',
          groups: [
            {
              logicalOperator: 'any',
              filters: [
                { operator: 'string', field: 'name', value: 'John' },
                { operator: 'range', field: 'age', value: { low: 18, high: 100 } },
              ],
            },
          ],
        },
        primaryDisplay: 'name',
      },
    ],
  },
}
export const UserGroupsExample = {
  value: {
    data: [{ _id: 'gr_engineering', name: 'Engineering', isDefault: false, managedByScim: false }],
  },
}
