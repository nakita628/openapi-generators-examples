import { t } from 'elysia'

export const ApplicationSchema = t.Object({
  name: t.String({ description: 'The name of the app.' }),
  url: t.Optional(
    t.String({ description: 'The URL by which the app is accessed, this must be URL encoded.' }),
  ),
})

export const WorkspaceSchema = t.Object({
  name: t.String({ description: 'The name of the app.' }),
  url: t.Optional(
    t.String({ description: 'The URL by which the app is accessed, this must be URL encoded.' }),
  ),
})

export const ApplicationOutputSchema = t.Object({
  data: t.Object({
    name: t.String({ description: 'The name of the app.' }),
    url: t.String({
      description: 'The URL by which the app is accessed, this must be URL encoded.',
    }),
    _id: t.String({ description: 'The ID of the app.' }),
    status: t.UnionEnum(['development', 'published'], {
      description: 'The status of the app, stating it if is the development or published version.',
      default: undefined,
    }),
    createdAt: t.String({
      description: 'States when the app was created, will be constant. Stored in ISO format.',
    }),
    updatedAt: t.String({
      description: 'States the last time the app was updated - stored in ISO format.',
    }),
    version: t.String({
      description: 'States the version of the Budibase client this app is currently based on.',
    }),
    tenantId: t.Optional(
      t.String({
        description: 'In a multi-tenant environment this will state the tenant this app is within.',
      }),
    ),
    lockedBy: t.Optional(
      t.Object({}, { description: 'The user this app is currently being built by.' }),
    ),
  }),
})

export const WorkspaceOutputSchema = t.Object({
  data: t.Object({
    name: t.String({ description: 'The name of the app.' }),
    url: t.String({
      description: 'The URL by which the app is accessed, this must be URL encoded.',
    }),
    _id: t.String({ description: 'The ID of the app.' }),
    status: t.UnionEnum(['development', 'published'], {
      description: 'The status of the app, stating it if is the development or published version.',
      default: undefined,
    }),
    createdAt: t.String({
      description: 'States when the app was created, will be constant. Stored in ISO format.',
    }),
    updatedAt: t.String({
      description: 'States the last time the app was updated - stored in ISO format.',
    }),
    version: t.String({
      description: 'States the version of the Budibase client this app is currently based on.',
    }),
    tenantId: t.Optional(
      t.String({
        description: 'In a multi-tenant environment this will state the tenant this app is within.',
      }),
    ),
    lockedBy: t.Optional(
      t.Object({}, { description: 'The user this app is currently being built by.' }),
    ),
  }),
})

export const ApplicationSearchSchema = t.Object({
  data: t.Array(
    t.Object({
      name: t.String({ description: 'The name of the app.' }),
      url: t.String({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
      _id: t.String({ description: 'The ID of the app.' }),
      status: t.UnionEnum(['development', 'published'], {
        description:
          'The status of the app, stating it if is the development or published version.',
        default: undefined,
      }),
      createdAt: t.String({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
      updatedAt: t.String({
        description: 'States the last time the app was updated - stored in ISO format.',
      }),
      version: t.String({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
      tenantId: t.Optional(
        t.String({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        }),
      ),
      lockedBy: t.Optional(
        t.Object({}, { description: 'The user this app is currently being built by.' }),
      ),
    }),
  ),
})

export const WorkspaceSearchSchema = t.Object({
  data: t.Array(
    t.Object({
      name: t.String({ description: 'The name of the app.' }),
      url: t.String({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
      _id: t.String({ description: 'The ID of the app.' }),
      status: t.UnionEnum(['development', 'published'], {
        description:
          'The status of the app, stating it if is the development or published version.',
        default: undefined,
      }),
      createdAt: t.String({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
      updatedAt: t.String({
        description: 'States the last time the app was updated - stored in ISO format.',
      }),
      version: t.String({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
      tenantId: t.Optional(
        t.String({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        }),
      ),
      lockedBy: t.Optional(
        t.Object({}, { description: 'The user this app is currently being built by.' }),
      ),
    }),
  ),
})

export const DeploymentOutputSchema = t.Object({
  data: t.Object({
    _id: t.String({ description: 'The ID of the app.' }),
    status: t.UnionEnum(['SUCCESS', 'FAILURE'], {
      description: 'Status of the deployment, whether it succeeded or failed',
      default: undefined,
    }),
    appUrl: t.String({ description: 'The URL of the published app' }),
  }),
})

export const AppExportSchema = t.Object({
  encryptPassword: t.String({ description: 'An optional password used to encrypt the export.' }),
  excludeRows: t.Boolean({
    description: 'Set whether the internal table rows should be excluded from the export.',
  }),
})

export const WorkspaceExportSchema = t.Object({
  encryptPassword: t.String({ description: 'An optional password used to encrypt the export.' }),
  excludeRows: t.Boolean({
    description: 'Set whether the internal table rows should be excluded from the export.',
  }),
})

export const RowSchema = t.Record(t.String(), t.Unknown(), {
  description: 'The row to be created/updated, based on the table schema.',
})

export const SearchOutputSchema = t.Object({
  data: t.Array(t.Object({}), {
    description:
      'An array of rows, these will each contain an _id field which can be used to update or delete them.',
  }),
  bookmark: t.Optional(
    t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description: 'If pagination in use, this should be provided.',
    }),
  ),
  hasNextPage: t.Optional(
    t.Boolean({
      description: 'If pagination in use, this will determine if there is another page to fetch.',
    }),
  ),
})

export const RowOutputSchema = t.Object({
  data: t.Object(
    {
      _id: t.String({ description: 'The ID of the row.' }),
      tableId: t.String({ description: 'The ID of the table this row comes from.' }),
    },
    {
      additionalProperties: t.Unknown(),
      description: 'The row to be created/updated, based on the table schema.',
    },
  ),
})

export const TableSchema = t.Object(
  {
    name: t.String({ description: 'The name of the table.' }),
    primaryDisplay: t.Optional(
      t.String({
        description:
          'The name of the column which should be used in relationship tags when relating to this table.',
      }),
    ),
    schema: t.Record(
      t.String(),
      t.Union([
        t.Object({
          type: t.Optional(t.Literal('link', { description: 'A relationship column.' })),
          constraints: t.Optional(
            t.Object(
              {
                type: t.Optional(t.String()),
                presence: t.Optional(
                  t.Union([
                    t.Boolean({ description: 'Defines whether the column is required or not.' }),
                    t.Object(
                      {
                        allowEmpty: t.Optional(
                          t.Boolean({
                            description: 'Defines whether the value is allowed to be empty or not.',
                          }),
                        ),
                      },
                      { description: 'Defines whether the column is required or not.' },
                    ),
                  ]),
                ),
                inclusion: t.Optional(
                  t.Array(t.Unknown(), {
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
          name: t.Optional(t.String({ description: 'The name of the column.' })),
          autocolumn: t.Optional(
            t.Boolean({ description: 'Defines whether the column is automatically generated.' }),
          ),
          width: t.Optional(
            t.Number({ description: 'Defines the width of the column in the data UI.' }),
          ),
          fieldName: t.Optional(
            t.String({
              description:
                'The name of the column which a relationship column is related to in another table.',
            }),
          ),
          tableId: t.Optional(
            t.String({
              description: 'The ID of the table which a relationship column is related to.',
            }),
          ),
          relationshipType: t.Optional(
            t.UnionEnum(['one-to-many', 'many-to-one', 'many-to-many'], {
              description: 'Defines the type of relationship that this column will be used for.',
              default: undefined,
            }),
          ),
          through: t.Optional(
            t.String({
              description:
                'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
            }),
          ),
          foreignKey: t.Optional(
            t.String({
              description:
                'When using a SQL table that contains a one to many relationship this defines the foreign key.',
            }),
          ),
          throughFrom: t.Optional(
            t.String({
              description:
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
            }),
          ),
          throughTo: t.Optional(
            t.String({
              description:
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
            }),
          ),
        }),
        t.Object({
          type: t.Optional(t.Literal('formula', { description: 'A formula column.' })),
          constraints: t.Optional(
            t.Object(
              {
                type: t.Optional(t.String()),
                presence: t.Optional(
                  t.Union([
                    t.Boolean({ description: 'Defines whether the column is required or not.' }),
                    t.Object(
                      {
                        allowEmpty: t.Optional(
                          t.Boolean({
                            description: 'Defines whether the value is allowed to be empty or not.',
                          }),
                        ),
                      },
                      { description: 'Defines whether the column is required or not.' },
                    ),
                  ]),
                ),
                inclusion: t.Optional(
                  t.Array(t.Unknown(), {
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
          name: t.Optional(t.String({ description: 'The name of the column.' })),
          autocolumn: t.Optional(
            t.Boolean({ description: 'Defines whether the column is automatically generated.' }),
          ),
          width: t.Optional(
            t.Number({ description: 'Defines the width of the column in the data UI.' }),
          ),
          formula: t.Optional(
            t.String({
              description:
                'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
            }),
          ),
          formulaType: t.Optional(
            t.UnionEnum(['static', 'dynamic'], {
              description: 'Defines whether this is a static or dynamic formula.',
              default: undefined,
            }),
          ),
        }),
        t.Object({
          type: t.Optional(
            t.UnionEnum(
              [
                'string',
                'longform',
                'options',
                'number',
                'boolean',
                'array',
                'datetime',
                'attachment',
                'attachment_single',
                'auto',
                'ai',
                'json',
                'internal',
                'barcodeqr',
                'signature_single',
                'bigint',
                'bb_reference',
                'bb_reference_single',
              ],
              {
                description:
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
                default: undefined,
              },
            ),
          ),
          constraints: t.Optional(
            t.Object(
              {
                type: t.Optional(t.String()),
                presence: t.Optional(
                  t.Union([
                    t.Boolean({ description: 'Defines whether the column is required or not.' }),
                    t.Object(
                      {
                        allowEmpty: t.Optional(
                          t.Boolean({
                            description: 'Defines whether the value is allowed to be empty or not.',
                          }),
                        ),
                      },
                      { description: 'Defines whether the column is required or not.' },
                    ),
                  ]),
                ),
                inclusion: t.Optional(
                  t.Array(t.Unknown(), {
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
          name: t.Optional(t.String({ description: 'The name of the column.' })),
          autocolumn: t.Optional(
            t.Boolean({ description: 'Defines whether the column is automatically generated.' }),
          ),
          width: t.Optional(
            t.Number({ description: 'Defines the width of the column in the data UI.' }),
          ),
        }),
      ]),
    ),
  },
  { description: 'The table to be created/updated.' },
)

export const TableOutputSchema = t.Object({
  data: t.Object(
    {
      name: t.String({ description: 'The name of the table.' }),
      primaryDisplay: t.Optional(
        t.String({
          description:
            'The name of the column which should be used in relationship tags when relating to this table.',
        }),
      ),
      schema: t.Record(
        t.String(),
        t.Union([
          t.Object({
            type: t.Optional(t.Literal('link', { description: 'A relationship column.' })),
            constraints: t.Optional(
              t.Object(
                {
                  type: t.Optional(t.String()),
                  presence: t.Optional(
                    t.Union([
                      t.Boolean({ description: 'Defines whether the column is required or not.' }),
                      t.Object(
                        {
                          allowEmpty: t.Optional(
                            t.Boolean({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            }),
                          ),
                        },
                        { description: 'Defines whether the column is required or not.' },
                      ),
                    ]),
                  ),
                  inclusion: t.Optional(
                    t.Array(t.Unknown(), {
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
            name: t.Optional(t.String({ description: 'The name of the column.' })),
            autocolumn: t.Optional(
              t.Boolean({ description: 'Defines whether the column is automatically generated.' }),
            ),
            width: t.Optional(
              t.Number({ description: 'Defines the width of the column in the data UI.' }),
            ),
            fieldName: t.Optional(
              t.String({
                description:
                  'The name of the column which a relationship column is related to in another table.',
              }),
            ),
            tableId: t.Optional(
              t.String({
                description: 'The ID of the table which a relationship column is related to.',
              }),
            ),
            relationshipType: t.Optional(
              t.UnionEnum(['one-to-many', 'many-to-one', 'many-to-many'], {
                description: 'Defines the type of relationship that this column will be used for.',
                default: undefined,
              }),
            ),
            through: t.Optional(
              t.String({
                description:
                  'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
              }),
            ),
            foreignKey: t.Optional(
              t.String({
                description:
                  'When using a SQL table that contains a one to many relationship this defines the foreign key.',
              }),
            ),
            throughFrom: t.Optional(
              t.String({
                description:
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
              }),
            ),
            throughTo: t.Optional(
              t.String({
                description:
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
              }),
            ),
          }),
          t.Object({
            type: t.Optional(t.Literal('formula', { description: 'A formula column.' })),
            constraints: t.Optional(
              t.Object(
                {
                  type: t.Optional(t.String()),
                  presence: t.Optional(
                    t.Union([
                      t.Boolean({ description: 'Defines whether the column is required or not.' }),
                      t.Object(
                        {
                          allowEmpty: t.Optional(
                            t.Boolean({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            }),
                          ),
                        },
                        { description: 'Defines whether the column is required or not.' },
                      ),
                    ]),
                  ),
                  inclusion: t.Optional(
                    t.Array(t.Unknown(), {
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
            name: t.Optional(t.String({ description: 'The name of the column.' })),
            autocolumn: t.Optional(
              t.Boolean({ description: 'Defines whether the column is automatically generated.' }),
            ),
            width: t.Optional(
              t.Number({ description: 'Defines the width of the column in the data UI.' }),
            ),
            formula: t.Optional(
              t.String({
                description:
                  'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
              }),
            ),
            formulaType: t.Optional(
              t.UnionEnum(['static', 'dynamic'], {
                description: 'Defines whether this is a static or dynamic formula.',
                default: undefined,
              }),
            ),
          }),
          t.Object({
            type: t.Optional(
              t.UnionEnum(
                [
                  'string',
                  'longform',
                  'options',
                  'number',
                  'boolean',
                  'array',
                  'datetime',
                  'attachment',
                  'attachment_single',
                  'auto',
                  'ai',
                  'json',
                  'internal',
                  'barcodeqr',
                  'signature_single',
                  'bigint',
                  'bb_reference',
                  'bb_reference_single',
                ],
                {
                  description:
                    'Defines the type of the column, most explain themselves, a link column is a relationship.',
                  default: undefined,
                },
              ),
            ),
            constraints: t.Optional(
              t.Object(
                {
                  type: t.Optional(t.String()),
                  presence: t.Optional(
                    t.Union([
                      t.Boolean({ description: 'Defines whether the column is required or not.' }),
                      t.Object(
                        {
                          allowEmpty: t.Optional(
                            t.Boolean({
                              description:
                                'Defines whether the value is allowed to be empty or not.',
                            }),
                          ),
                        },
                        { description: 'Defines whether the column is required or not.' },
                      ),
                    ]),
                  ),
                  inclusion: t.Optional(
                    t.Array(t.Unknown(), {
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
            name: t.Optional(t.String({ description: 'The name of the column.' })),
            autocolumn: t.Optional(
              t.Boolean({ description: 'Defines whether the column is automatically generated.' }),
            ),
            width: t.Optional(
              t.Number({ description: 'Defines the width of the column in the data UI.' }),
            ),
          }),
        ]),
      ),
      _id: t.String({ description: 'The ID of the table.' }),
    },
    { description: 'The table to be created/updated.' },
  ),
})

export const TableSearchSchema = t.Object({
  data: t.Array(
    t.Object(
      {
        name: t.String({ description: 'The name of the table.' }),
        primaryDisplay: t.Optional(
          t.String({
            description:
              'The name of the column which should be used in relationship tags when relating to this table.',
          }),
        ),
        schema: t.Record(
          t.String(),
          t.Union([
            t.Object({
              type: t.Optional(t.Literal('link', { description: 'A relationship column.' })),
              constraints: t.Optional(
                t.Object(
                  {
                    type: t.Optional(t.String()),
                    presence: t.Optional(
                      t.Union([
                        t.Boolean({
                          description: 'Defines whether the column is required or not.',
                        }),
                        t.Object(
                          {
                            allowEmpty: t.Optional(
                              t.Boolean({
                                description:
                                  'Defines whether the value is allowed to be empty or not.',
                              }),
                            ),
                          },
                          { description: 'Defines whether the column is required or not.' },
                        ),
                      ]),
                    ),
                    inclusion: t.Optional(
                      t.Array(t.Unknown(), {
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
              name: t.Optional(t.String({ description: 'The name of the column.' })),
              autocolumn: t.Optional(
                t.Boolean({
                  description: 'Defines whether the column is automatically generated.',
                }),
              ),
              width: t.Optional(
                t.Number({ description: 'Defines the width of the column in the data UI.' }),
              ),
              fieldName: t.Optional(
                t.String({
                  description:
                    'The name of the column which a relationship column is related to in another table.',
                }),
              ),
              tableId: t.Optional(
                t.String({
                  description: 'The ID of the table which a relationship column is related to.',
                }),
              ),
              relationshipType: t.Optional(
                t.UnionEnum(['one-to-many', 'many-to-one', 'many-to-many'], {
                  description:
                    'Defines the type of relationship that this column will be used for.',
                  default: undefined,
                }),
              ),
              through: t.Optional(
                t.String({
                  description:
                    'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
                }),
              ),
              foreignKey: t.Optional(
                t.String({
                  description:
                    'When using a SQL table that contains a one to many relationship this defines the foreign key.',
                }),
              ),
              throughFrom: t.Optional(
                t.String({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
                }),
              ),
              throughTo: t.Optional(
                t.String({
                  description:
                    'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
                }),
              ),
            }),
            t.Object({
              type: t.Optional(t.Literal('formula', { description: 'A formula column.' })),
              constraints: t.Optional(
                t.Object(
                  {
                    type: t.Optional(t.String()),
                    presence: t.Optional(
                      t.Union([
                        t.Boolean({
                          description: 'Defines whether the column is required or not.',
                        }),
                        t.Object(
                          {
                            allowEmpty: t.Optional(
                              t.Boolean({
                                description:
                                  'Defines whether the value is allowed to be empty or not.',
                              }),
                            ),
                          },
                          { description: 'Defines whether the column is required or not.' },
                        ),
                      ]),
                    ),
                    inclusion: t.Optional(
                      t.Array(t.Unknown(), {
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
              name: t.Optional(t.String({ description: 'The name of the column.' })),
              autocolumn: t.Optional(
                t.Boolean({
                  description: 'Defines whether the column is automatically generated.',
                }),
              ),
              width: t.Optional(
                t.Number({ description: 'Defines the width of the column in the data UI.' }),
              ),
              formula: t.Optional(
                t.String({
                  description:
                    'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
                }),
              ),
              formulaType: t.Optional(
                t.UnionEnum(['static', 'dynamic'], {
                  description: 'Defines whether this is a static or dynamic formula.',
                  default: undefined,
                }),
              ),
            }),
            t.Object({
              type: t.Optional(
                t.UnionEnum(
                  [
                    'string',
                    'longform',
                    'options',
                    'number',
                    'boolean',
                    'array',
                    'datetime',
                    'attachment',
                    'attachment_single',
                    'auto',
                    'ai',
                    'json',
                    'internal',
                    'barcodeqr',
                    'signature_single',
                    'bigint',
                    'bb_reference',
                    'bb_reference_single',
                  ],
                  {
                    description:
                      'Defines the type of the column, most explain themselves, a link column is a relationship.',
                    default: undefined,
                  },
                ),
              ),
              constraints: t.Optional(
                t.Object(
                  {
                    type: t.Optional(t.String()),
                    presence: t.Optional(
                      t.Union([
                        t.Boolean({
                          description: 'Defines whether the column is required or not.',
                        }),
                        t.Object(
                          {
                            allowEmpty: t.Optional(
                              t.Boolean({
                                description:
                                  'Defines whether the value is allowed to be empty or not.',
                              }),
                            ),
                          },
                          { description: 'Defines whether the column is required or not.' },
                        ),
                      ]),
                    ),
                    inclusion: t.Optional(
                      t.Array(t.Unknown(), {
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
              name: t.Optional(t.String({ description: 'The name of the column.' })),
              autocolumn: t.Optional(
                t.Boolean({
                  description: 'Defines whether the column is automatically generated.',
                }),
              ),
              width: t.Optional(
                t.Number({ description: 'Defines the width of the column in the data UI.' }),
              ),
            }),
          ]),
        ),
        _id: t.String({ description: 'The ID of the table.' }),
      },
      { description: 'The table to be created/updated.' },
    ),
  ),
})

export const ExecuteQuerySchema = t.Object(
  {
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'This contains the required parameters for the query, this depends on query type, setup and bindings.',
      }),
    ),
    pagination: t.Optional(
      t.Object(
        {
          page: t.Optional(
            t.String({ description: 'The page which has been returned from a previous query.' }),
          ),
          limit: t.Optional(t.Number({ description: 'The number of rows to return per page.' })),
        },
        {
          description:
            'For supported query types (currently on REST) pagination can be performed using these properties.',
        },
      ),
    ),
  },
  { description: 'The parameters required for executing a query.' },
)

export const ExecuteQueryOutputSchema = t.Object({
  data: t.Array(t.Object({}), { description: 'The data response from the query.' }),
  extra: t.Optional(
    t.Object(
      {
        headers: t.Optional(
          t.Object(
            {},
            {
              description:
                'If carrying out a REST request, this will contain the response headers.',
            },
          ),
        ),
        raw: t.Optional(t.String({ description: 'The raw query response, as a string.' })),
      },
      { description: 'Extra information that is not part of the main data, e.g. headers.' },
    ),
  ),
  pagination: t.Optional(
    t.Object(
      {},
      {
        description:
          'If pagination is supported, this will contain the bookmark/anchor information for it.',
      },
    ),
  ),
})

export const QuerySchema = t.Object({
  _id: t.String({ description: 'The ID of the query.' }),
  datasourceId: t.Optional(
    t.String({ description: 'The ID of the datasource the query belongs to.' }),
  ),
  parameters: t.Optional(
    t.Array(t.String(), { description: 'The bindings which are required to perform this query.' }),
  ),
  fields: t.Optional(
    t.Object(
      {},
      { description: 'The fields that are used to perform this query, e.g. the sql statement' },
    ),
  ),
  queryVerb: t.Optional(
    t.UnionEnum(['create', 'read', 'update', 'delete'], {
      description: 'The verb that describes this query.',
      default: undefined,
    }),
  ),
  name: t.String({ description: 'The name of the query.' }),
  schema: t.Object(
    {},
    { description: 'The schema of the data returned when the query is executed.' },
  ),
  transformer: t.Optional(
    t.String({
      description:
        'The JavaScript transformer function, applied after the query responds with data.',
    }),
  ),
  readable: t.Optional(t.Boolean({ description: 'Whether the query has readable data.' })),
})

export const QuerySearchSchema = t.Object({
  data: t.Array(
    t.Object({
      _id: t.String({ description: 'The ID of the query.' }),
      datasourceId: t.Optional(
        t.String({ description: 'The ID of the datasource the query belongs to.' }),
      ),
      parameters: t.Optional(
        t.Array(t.String(), {
          description: 'The bindings which are required to perform this query.',
        }),
      ),
      fields: t.Optional(
        t.Object(
          {},
          { description: 'The fields that are used to perform this query, e.g. the sql statement' },
        ),
      ),
      queryVerb: t.Optional(
        t.UnionEnum(['create', 'read', 'update', 'delete'], {
          description: 'The verb that describes this query.',
          default: undefined,
        }),
      ),
      name: t.String({ description: 'The name of the query.' }),
      schema: t.Object(
        {},
        { description: 'The schema of the data returned when the query is executed.' },
      ),
      transformer: t.Optional(
        t.String({
          description:
            'The JavaScript transformer function, applied after the query responds with data.',
        }),
      ),
      readable: t.Optional(t.Boolean({ description: 'Whether the query has readable data.' })),
    }),
  ),
})

export const UserSchema = t.Object({
  email: t.String({ description: 'The email address of the user, this must be unique.' }),
  password: t.Optional(
    t.String({
      description:
        'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
    }),
  ),
  status: t.Optional(
    t.Literal('active', { description: 'The status of the user, if they are active.' }),
  ),
  firstName: t.Optional(t.String({ description: 'The first name of the user' })),
  lastName: t.Optional(t.String({ description: 'The last name of the user' })),
  forceResetPassword: t.Optional(
    t.Boolean({
      description: 'If set to true forces the user to reset their password on first login.',
    }),
  ),
  builder: t.Optional(
    t.Object(
      {
        global: t.Optional(
          t.Boolean({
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
  admin: t.Optional(
    t.Object(
      {
        global: t.Optional(
          t.Boolean({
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
  roles: t.Optional(
    t.Record(
      t.String(),
      t.String({
        description:
          'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
      }),
      {
        description:
          'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
      },
    ),
  ),
  userGroups: t.Optional(
    t.Array(t.String({ pattern: '^gr_' }), {
      uniqueItems: true,
      description:
        "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
    }),
  ),
})

export const UserOutputSchema = t.Object({
  data: t.Object({
    email: t.String({ description: 'The email address of the user, this must be unique.' }),
    password: t.Optional(
      t.String({
        description:
          'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
      }),
    ),
    status: t.Optional(
      t.Literal('active', { description: 'The status of the user, if they are active.' }),
    ),
    firstName: t.Optional(t.String({ description: 'The first name of the user' })),
    lastName: t.Optional(t.String({ description: 'The last name of the user' })),
    forceResetPassword: t.Optional(
      t.Boolean({
        description: 'If set to true forces the user to reset their password on first login.',
      }),
    ),
    builder: t.Optional(
      t.Object(
        {
          global: t.Optional(
            t.Boolean({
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
    admin: t.Optional(
      t.Object(
        {
          global: t.Optional(
            t.Boolean({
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
    roles: t.Optional(
      t.Record(
        t.String(),
        t.String({
          description:
            'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
        }),
        {
          description:
            'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
        },
      ),
    ),
    userGroups: t.Optional(
      t.Array(t.String({ pattern: '^gr_' }), {
        uniqueItems: true,
        description: 'The IDs of the groups the user belongs to.',
      }),
    ),
    _id: t.String({ description: 'The ID of the user.' }),
  }),
})

export const UserSearchSchema = t.Object({
  data: t.Array(
    t.Object({
      email: t.String({ description: 'The email address of the user, this must be unique.' }),
      password: t.Optional(
        t.String({
          description:
            'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
        }),
      ),
      status: t.Optional(
        t.Literal('active', { description: 'The status of the user, if they are active.' }),
      ),
      firstName: t.Optional(t.String({ description: 'The first name of the user' })),
      lastName: t.Optional(t.String({ description: 'The last name of the user' })),
      forceResetPassword: t.Optional(
        t.Boolean({
          description: 'If set to true forces the user to reset their password on first login.',
        }),
      ),
      builder: t.Optional(
        t.Object(
          {
            global: t.Optional(
              t.Boolean({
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
      admin: t.Optional(
        t.Object(
          {
            global: t.Optional(
              t.Boolean({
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
      roles: t.Optional(
        t.Record(
          t.String(),
          t.String({
            description:
              'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
          }),
          {
            description:
              'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
          },
        ),
      ),
      userGroups: t.Optional(
        t.Array(t.String({ pattern: '^gr_' }), {
          uniqueItems: true,
          description: 'The IDs of the groups the user belongs to.',
        }),
      ),
      _id: t.String({ description: 'The ID of the user.' }),
    }),
  ),
})

export const RowSearchSchema = t.Object({
  query: t.Object({
    allOr: t.Optional(
      t.Boolean({
        description:
          'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
      }),
    ),
    string: t.Optional(
      t.Record(t.String(), t.String({ description: 'The value to search for in the column.' }), {
        example: { columnName1: 'value', columnName2: 'value' },
        description:
          'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
      }),
    ),
    fuzzy: t.Optional(
      t.Object(
        {},
        {
          description:
            "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
        },
      ),
    ),
    range: t.Optional(
      t.Object(
        {},
        {
          example: { columnName1: { low: 10, high: 20 } },
          description:
            'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
        },
      ),
    ),
    equal: t.Optional(
      t.Object(
        {},
        {
          description: 'Searches for rows that have a column value that is exactly the value set.',
        },
      ),
    ),
    notEqual: t.Optional(
      t.Object(
        {},
        { description: 'Searches for any row which does not contain the specified column value.' },
      ),
    ),
    empty: t.Optional(
      t.Object(
        {},
        {
          example: { columnName1: '' },
          description:
            'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
        },
      ),
    ),
    notEmpty: t.Optional(
      t.Object({}, { description: 'Searches for rows which have the specified column.' }),
    ),
    oneOf: t.Optional(
      t.Object(
        {},
        {
          description:
            'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
        },
      ),
    ),
    contains: t.Optional(
      t.Object(
        {},
        {
          example: { arrayColumn: ['a', 'b'] },
          description:
            'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
        },
      ),
    ),
    notContains: t.Optional(
      t.Object(
        {},
        {
          example: { arrayColumn: ['a', 'b'] },
          description:
            'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
        },
      ),
    ),
    containsAny: t.Optional(
      t.Object(
        {},
        {
          example: { arrayColumn: ['a', 'b'] },
          description:
            'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
        },
      ),
    ),
  }),
  paginate: t.Optional(
    t.Boolean({ description: 'Enables pagination, by default this is disabled.' }),
  ),
  bookmark: t.Optional(
    t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
      description:
        'If retrieving another page, the bookmark from the previous request must be supplied.',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
    }),
  ),
  sort: t.Optional(
    t.Object(
      {
        order: t.Optional(
          t.UnionEnum(['ascending', 'descending'], {
            description: 'The order of the sort, by default this is ascending.',
            default: undefined,
          }),
        ),
        column: t.Optional(
          t.String({ description: 'The name of the column by which the rows will be sorted.' }),
        ),
        type: t.Optional(
          t.UnionEnum(['string', 'number'], {
            description:
              'Defines whether the column should be treated as a string or as numbers when sorting.',
            default: undefined,
          }),
        ),
      },
      { description: 'A set of parameters describing the sort behaviour of the search.' },
    ),
  ),
})

export const NameSearchSchema = t.Object({
  name: t.String({
    description:
      'The name to be used when searching - this will be used in a case insensitive starts with match.',
  }),
})

export const RolesAssignSchema = t.Object({
  appBuilder: t.Optional(
    t.Object(
      {
        appId: t.String({
          description: 'The app that the users should have app builder privileges granted for.',
        }),
      },
      { description: 'Allow setting users to builders per app.' },
    ),
  ),
  builder: t.Optional(
    t.Boolean({ description: 'Add/remove global builder permissions from the list of users.' }),
  ),
  admin: t.Optional(
    t.Boolean({ description: 'Add/remove global admin permissions from the list of users.' }),
  ),
  role: t.Optional(
    t.Object(
      {
        roleId: t.String({ description: 'The role ID, such as BASIC, ADMIN or a custom role ID.' }),
        appId: t.String({ description: 'The app that the role relates to.' }),
      },
      { description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' },
    ),
  ),
  userIds: t.Array(t.String(), {
    description: 'The user IDs to be updated to add/remove the specified roles.',
  }),
})

export const RolesUnAssignSchema = t.Object({
  appBuilder: t.Optional(
    t.Object(
      {
        appId: t.String({
          description: 'The app that the users should have app builder privileges granted for.',
        }),
      },
      { description: 'Allow setting users to builders per app.' },
    ),
  ),
  builder: t.Optional(
    t.Boolean({ description: 'Add/remove global builder permissions from the list of users.' }),
  ),
  admin: t.Optional(
    t.Boolean({ description: 'Add/remove global admin permissions from the list of users.' }),
  ),
  role: t.Optional(
    t.Object(
      {
        roleId: t.String({ description: 'The role ID, such as BASIC, ADMIN or a custom role ID.' }),
        appId: t.String({ description: 'The app that the role relates to.' }),
      },
      { description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' },
    ),
  ),
  userIds: t.Array(t.String(), {
    description: 'The user IDs to be updated to add/remove the specified roles.',
  }),
})

export const RolesOutputSchema = t.Object({
  data: t.Object({ userIds: t.Array(t.String(), { description: "The updated users' IDs" }) }),
})

export const ViewSchema = t.Object(
  {
    name: t.String({ description: 'The name of the view.' }),
    tableId: t.String({ description: 'The ID of the table this view is based on.' }),
    type: t.Optional(
      t.Literal('calculation', {
        description: 'The type of view - standard (empty value) or calculation.',
      }),
    ),
    primaryDisplay: t.Optional(
      t.String({
        description:
          'A column used to display rows from this view - usually used when rendered in tables.',
      }),
    ),
    query: t.Optional(
      t.Object(
        {
          logicalOperator: t.Optional(
            t.UnionEnum(['all', 'any'], {
              description:
                'When using groups this defines whether all of the filters must match, or only one of them.',
              default: undefined,
            }),
          ),
          onEmptyFilter: t.Optional(
            t.UnionEnum(['all', 'none'], {
              description: 'If no filters match, should the view return all rows, or no rows.',
              default: undefined,
            }),
          ),
          groups: t.Optional(
            t.Array(
              t.Object({
                logicalOperator: t.Optional(
                  t.UnionEnum(['all', 'any'], {
                    description:
                      'When using groups this defines whether all of the filters must match, or only one of them.',
                    default: undefined,
                  }),
                ),
                filters: t.Optional(
                  t.Array(
                    t.Object({
                      operator: t.Optional(
                        t.UnionEnum(
                          [
                            'equal',
                            'notEqual',
                            'empty',
                            'notEmpty',
                            'fuzzy',
                            'string',
                            'contains',
                            'notContains',
                            'containsAny',
                            'oneOf',
                            'notOneOf',
                            'range',
                          ],
                          {
                            description: 'The type of search operation which is being performed.',
                            default: undefined,
                          },
                        ),
                      ),
                      field: t.Optional(
                        t.String({
                          description: 'The field in the view to perform the search on.',
                        }),
                      ),
                      value: t.Optional(
                        t.Union(
                          [t.String(), t.Number(), t.Boolean(), t.Object({}), t.Array(t.Unknown())],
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
                groups: t.Optional(
                  t.Array(
                    t.Object({
                      logicalOperator: t.Optional(
                        t.UnionEnum(['all', 'any'], {
                          description:
                            'When using groups this defines whether all of the filters must match, or only one of them.',
                          default: undefined,
                        }),
                      ),
                      filters: t.Optional(
                        t.Array(
                          t.Object({
                            operator: t.Optional(
                              t.UnionEnum(
                                [
                                  'equal',
                                  'notEqual',
                                  'empty',
                                  'notEmpty',
                                  'fuzzy',
                                  'string',
                                  'contains',
                                  'notContains',
                                  'containsAny',
                                  'oneOf',
                                  'notOneOf',
                                  'range',
                                ],
                                {
                                  description:
                                    'The type of search operation which is being performed.',
                                  default: undefined,
                                },
                              ),
                            ),
                            field: t.Optional(
                              t.String({
                                description: 'The field in the view to perform the search on.',
                              }),
                            ),
                            value: t.Optional(
                              t.Union(
                                [
                                  t.String(),
                                  t.Number(),
                                  t.Boolean(),
                                  t.Object({}),
                                  t.Array(t.Unknown()),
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
    sort: t.Optional(
      t.Union([
        t.Object({
          field: t.String({ description: 'The field from the table/view schema to sort on.' }),
          order: t.Optional(
            t.UnionEnum(['ascending', 'descending'], {
              description: 'The order in which to sort.',
              default: undefined,
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['string', 'number'], {
              description: 'The type of sort to perform (by number, or by alphabetically).',
              default: undefined,
            }),
          ),
        }),
        t.Array(
          t.Object({
            field: t.String({ description: 'The field from the table/view schema to sort on.' }),
            order: t.Optional(
              t.UnionEnum(['ascending', 'descending'], {
                description: 'The order in which to sort.',
                default: undefined,
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['string', 'number'], {
                description: 'The type of sort to perform (by number, or by alphabetically).',
                default: undefined,
              }),
            ),
          }),
        ),
      ]),
    ),
    schema: t.Record(
      t.String(),
      t.Union([
        t.Object({
          visible: t.Optional(
            t.Boolean({
              description:
                'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
            }),
          ),
          readonly: t.Optional(
            t.Boolean({
              description:
                "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
            }),
          ),
          order: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'A number defining where the column shows up in tables, lowest being first.',
            }),
          ),
          width: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'A width for the column, defined in pixels - this affects rendering in tables.',
            }),
          ),
          column: t.Optional(
            t.Array(t.Object({ readonly: t.Optional(t.Boolean()) }), {
              description:
                'If this is a relationship column, we can set the columns we wish to include',
            }),
          ),
        }),
        t.Object({
          calculationType: t.Optional(
            t.UnionEnum(['sum', 'avg', 'count', 'min', 'max'], {
              description:
                'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
              default: undefined,
            }),
          ),
          field: t.Optional(
            t.String({ description: 'The field from the table to perform the calculation on.' }),
          ),
          distinct: t.Optional(
            t.Boolean({
              description:
                'Can be used in tandem with the count calculation type, to count unique entries.',
            }),
          ),
        }),
      ]),
    ),
  },
  { description: 'The view to be created/updated.' },
)

export const ViewOutputSchema = t.Object({
  data: t.Object(
    {
      name: t.String({ description: 'The name of the view.' }),
      tableId: t.String({ description: 'The ID of the table this view is based on.' }),
      type: t.Optional(
        t.Literal('calculation', {
          description: 'The type of view - standard (empty value) or calculation.',
        }),
      ),
      primaryDisplay: t.Optional(
        t.String({
          description:
            'A column used to display rows from this view - usually used when rendered in tables.',
        }),
      ),
      query: t.Optional(
        t.Object(
          {
            logicalOperator: t.Optional(
              t.UnionEnum(['all', 'any'], {
                description:
                  'When using groups this defines whether all of the filters must match, or only one of them.',
                default: undefined,
              }),
            ),
            onEmptyFilter: t.Optional(
              t.UnionEnum(['all', 'none'], {
                description: 'If no filters match, should the view return all rows, or no rows.',
                default: undefined,
              }),
            ),
            groups: t.Optional(
              t.Array(
                t.Object({
                  logicalOperator: t.Optional(
                    t.UnionEnum(['all', 'any'], {
                      description:
                        'When using groups this defines whether all of the filters must match, or only one of them.',
                      default: undefined,
                    }),
                  ),
                  filters: t.Optional(
                    t.Array(
                      t.Object({
                        operator: t.Optional(
                          t.UnionEnum(
                            [
                              'equal',
                              'notEqual',
                              'empty',
                              'notEmpty',
                              'fuzzy',
                              'string',
                              'contains',
                              'notContains',
                              'containsAny',
                              'oneOf',
                              'notOneOf',
                              'range',
                            ],
                            {
                              description: 'The type of search operation which is being performed.',
                              default: undefined,
                            },
                          ),
                        ),
                        field: t.Optional(
                          t.String({
                            description: 'The field in the view to perform the search on.',
                          }),
                        ),
                        value: t.Optional(
                          t.Union(
                            [
                              t.String(),
                              t.Number(),
                              t.Boolean(),
                              t.Object({}),
                              t.Array(t.Unknown()),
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
                  groups: t.Optional(
                    t.Array(
                      t.Object({
                        logicalOperator: t.Optional(
                          t.UnionEnum(['all', 'any'], {
                            description:
                              'When using groups this defines whether all of the filters must match, or only one of them.',
                            default: undefined,
                          }),
                        ),
                        filters: t.Optional(
                          t.Array(
                            t.Object({
                              operator: t.Optional(
                                t.UnionEnum(
                                  [
                                    'equal',
                                    'notEqual',
                                    'empty',
                                    'notEmpty',
                                    'fuzzy',
                                    'string',
                                    'contains',
                                    'notContains',
                                    'containsAny',
                                    'oneOf',
                                    'notOneOf',
                                    'range',
                                  ],
                                  {
                                    description:
                                      'The type of search operation which is being performed.',
                                    default: undefined,
                                  },
                                ),
                              ),
                              field: t.Optional(
                                t.String({
                                  description: 'The field in the view to perform the search on.',
                                }),
                              ),
                              value: t.Optional(
                                t.Union(
                                  [
                                    t.String(),
                                    t.Number(),
                                    t.Boolean(),
                                    t.Object({}),
                                    t.Array(t.Unknown()),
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
      sort: t.Optional(
        t.Union([
          t.Object({
            field: t.String({ description: 'The field from the table/view schema to sort on.' }),
            order: t.Optional(
              t.UnionEnum(['ascending', 'descending'], {
                description: 'The order in which to sort.',
                default: undefined,
              }),
            ),
            type: t.Optional(
              t.UnionEnum(['string', 'number'], {
                description: 'The type of sort to perform (by number, or by alphabetically).',
                default: undefined,
              }),
            ),
          }),
          t.Array(
            t.Object({
              field: t.String({ description: 'The field from the table/view schema to sort on.' }),
              order: t.Optional(
                t.UnionEnum(['ascending', 'descending'], {
                  description: 'The order in which to sort.',
                  default: undefined,
                }),
              ),
              type: t.Optional(
                t.UnionEnum(['string', 'number'], {
                  description: 'The type of sort to perform (by number, or by alphabetically).',
                  default: undefined,
                }),
              ),
            }),
          ),
        ]),
      ),
      schema: t.Record(
        t.String(),
        t.Union([
          t.Object({
            visible: t.Optional(
              t.Boolean({
                description:
                  'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
              }),
            ),
            readonly: t.Optional(
              t.Boolean({
                description:
                  "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
              }),
            ),
            order: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A number defining where the column shows up in tables, lowest being first.',
              }),
            ),
            width: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A width for the column, defined in pixels - this affects rendering in tables.',
              }),
            ),
            column: t.Optional(
              t.Array(t.Object({ readonly: t.Optional(t.Boolean()) }), {
                description:
                  'If this is a relationship column, we can set the columns we wish to include',
              }),
            ),
          }),
          t.Object({
            calculationType: t.Optional(
              t.UnionEnum(['sum', 'avg', 'count', 'min', 'max'], {
                description:
                  'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                default: undefined,
              }),
            ),
            field: t.Optional(
              t.String({ description: 'The field from the table to perform the calculation on.' }),
            ),
            distinct: t.Optional(
              t.Boolean({
                description:
                  'Can be used in tandem with the count calculation type, to count unique entries.',
              }),
            ),
          }),
        ]),
      ),
      id: t.String({ description: 'The ID of the view.' }),
    },
    { description: 'The view to be created/updated.' },
  ),
})

export const ViewSearchSchema = t.Object({
  data: t.Array(
    t.Object(
      {
        name: t.String({ description: 'The name of the view.' }),
        tableId: t.String({ description: 'The ID of the table this view is based on.' }),
        type: t.Optional(
          t.Literal('calculation', {
            description: 'The type of view - standard (empty value) or calculation.',
          }),
        ),
        primaryDisplay: t.Optional(
          t.String({
            description:
              'A column used to display rows from this view - usually used when rendered in tables.',
          }),
        ),
        query: t.Optional(
          t.Object(
            {
              logicalOperator: t.Optional(
                t.UnionEnum(['all', 'any'], {
                  description:
                    'When using groups this defines whether all of the filters must match, or only one of them.',
                  default: undefined,
                }),
              ),
              onEmptyFilter: t.Optional(
                t.UnionEnum(['all', 'none'], {
                  description: 'If no filters match, should the view return all rows, or no rows.',
                  default: undefined,
                }),
              ),
              groups: t.Optional(
                t.Array(
                  t.Object({
                    logicalOperator: t.Optional(
                      t.UnionEnum(['all', 'any'], {
                        description:
                          'When using groups this defines whether all of the filters must match, or only one of them.',
                        default: undefined,
                      }),
                    ),
                    filters: t.Optional(
                      t.Array(
                        t.Object({
                          operator: t.Optional(
                            t.UnionEnum(
                              [
                                'equal',
                                'notEqual',
                                'empty',
                                'notEmpty',
                                'fuzzy',
                                'string',
                                'contains',
                                'notContains',
                                'containsAny',
                                'oneOf',
                                'notOneOf',
                                'range',
                              ],
                              {
                                description:
                                  'The type of search operation which is being performed.',
                                default: undefined,
                              },
                            ),
                          ),
                          field: t.Optional(
                            t.String({
                              description: 'The field in the view to perform the search on.',
                            }),
                          ),
                          value: t.Optional(
                            t.Union(
                              [
                                t.String(),
                                t.Number(),
                                t.Boolean(),
                                t.Object({}),
                                t.Array(t.Unknown()),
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
                    groups: t.Optional(
                      t.Array(
                        t.Object({
                          logicalOperator: t.Optional(
                            t.UnionEnum(['all', 'any'], {
                              description:
                                'When using groups this defines whether all of the filters must match, or only one of them.',
                              default: undefined,
                            }),
                          ),
                          filters: t.Optional(
                            t.Array(
                              t.Object({
                                operator: t.Optional(
                                  t.UnionEnum(
                                    [
                                      'equal',
                                      'notEqual',
                                      'empty',
                                      'notEmpty',
                                      'fuzzy',
                                      'string',
                                      'contains',
                                      'notContains',
                                      'containsAny',
                                      'oneOf',
                                      'notOneOf',
                                      'range',
                                    ],
                                    {
                                      description:
                                        'The type of search operation which is being performed.',
                                      default: undefined,
                                    },
                                  ),
                                ),
                                field: t.Optional(
                                  t.String({
                                    description: 'The field in the view to perform the search on.',
                                  }),
                                ),
                                value: t.Optional(
                                  t.Union(
                                    [
                                      t.String(),
                                      t.Number(),
                                      t.Boolean(),
                                      t.Object({}),
                                      t.Array(t.Unknown()),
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
        sort: t.Optional(
          t.Union([
            t.Object({
              field: t.String({ description: 'The field from the table/view schema to sort on.' }),
              order: t.Optional(
                t.UnionEnum(['ascending', 'descending'], {
                  description: 'The order in which to sort.',
                  default: undefined,
                }),
              ),
              type: t.Optional(
                t.UnionEnum(['string', 'number'], {
                  description: 'The type of sort to perform (by number, or by alphabetically).',
                  default: undefined,
                }),
              ),
            }),
            t.Array(
              t.Object({
                field: t.String({
                  description: 'The field from the table/view schema to sort on.',
                }),
                order: t.Optional(
                  t.UnionEnum(['ascending', 'descending'], {
                    description: 'The order in which to sort.',
                    default: undefined,
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum(['string', 'number'], {
                    description: 'The type of sort to perform (by number, or by alphabetically).',
                    default: undefined,
                  }),
                ),
              }),
            ),
          ]),
        ),
        schema: t.Record(
          t.String(),
          t.Union([
            t.Object({
              visible: t.Optional(
                t.Boolean({
                  description:
                    'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
                }),
              ),
              readonly: t.Optional(
                t.Boolean({
                  description:
                    "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
                }),
              ),
              order: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'A number defining where the column shows up in tables, lowest being first.',
                }),
              ),
              width: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'A width for the column, defined in pixels - this affects rendering in tables.',
                }),
              ),
              column: t.Optional(
                t.Array(t.Object({ readonly: t.Optional(t.Boolean()) }), {
                  description:
                    'If this is a relationship column, we can set the columns we wish to include',
                }),
              ),
            }),
            t.Object({
              calculationType: t.Optional(
                t.UnionEnum(['sum', 'avg', 'count', 'min', 'max'], {
                  description:
                    'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
                  default: undefined,
                }),
              ),
              field: t.Optional(
                t.String({
                  description: 'The field from the table to perform the calculation on.',
                }),
              ),
              distinct: t.Optional(
                t.Boolean({
                  description:
                    'Can be used in tandem with the count calculation type, to count unique entries.',
                }),
              ),
            }),
          ]),
        ),
        id: t.String({ description: 'The ID of the view.' }),
      },
      { description: 'The view to be created/updated.' },
    ),
  ),
})

export const UserGroupListSchema = t.Object({
  data: t.Array(
    t.Object({
      _id: t.String({ description: "The group ID to use in a user's userGroups array." }),
      name: t.String({ description: "The group's name." }),
      isDefault: t.Boolean({
        description: 'Whether new users are automatically assigned to this group.',
      }),
      managedByScim: t.Boolean({
        description:
          'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
      }),
    }),
  ),
})
