import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ApplicationSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the app.' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL by which the app is accessed, this must be URL encoded.',
    }),
  ),
})

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const WorkspaceSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the app.' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL by which the app is accessed, this must be URL encoded.',
    }),
  ),
})

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const ApplicationOutputSchema = Schema.Struct({
  data: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the app.' }),
    url: Schema.String.annotate({
      description: 'The URL by which the app is accessed, this must be URL encoded.',
    }),
    _id: Schema.String.annotate({ description: 'The ID of the app.' }),
    status: Schema.Literals(['development', 'published']).annotate({
      description: 'The status of the app, stating it if is the development or published version.',
    }),
    createdAt: Schema.String.annotate({
      description: 'States when the app was created, will be constant. Stored in ISO format.',
    }),
    updatedAt: Schema.String.annotate({
      description: 'States the last time the app was updated - stored in ISO format.',
    }),
    version: Schema.String.annotate({
      description: 'States the version of the Budibase client this app is currently based on.',
    }),
    tenantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'In a multi-tenant environment this will state the tenant this app is within.',
      }),
    ),
    lockedBy: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'The user this app is currently being built by.' }),
    ),
  }),
})

export type ApplicationOutput = Schema.Schema.Type<typeof ApplicationOutputSchema>

export const WorkspaceOutputSchema = Schema.Struct({
  data: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the app.' }),
    url: Schema.String.annotate({
      description: 'The URL by which the app is accessed, this must be URL encoded.',
    }),
    _id: Schema.String.annotate({ description: 'The ID of the app.' }),
    status: Schema.Literals(['development', 'published']).annotate({
      description: 'The status of the app, stating it if is the development or published version.',
    }),
    createdAt: Schema.String.annotate({
      description: 'States when the app was created, will be constant. Stored in ISO format.',
    }),
    updatedAt: Schema.String.annotate({
      description: 'States the last time the app was updated - stored in ISO format.',
    }),
    version: Schema.String.annotate({
      description: 'States the version of the Budibase client this app is currently based on.',
    }),
    tenantId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'In a multi-tenant environment this will state the tenant this app is within.',
      }),
    ),
    lockedBy: Schema.optionalKey(
      Schema.Struct({}).annotate({ description: 'The user this app is currently being built by.' }),
    ),
  }),
})

export type WorkspaceOutput = Schema.Schema.Type<typeof WorkspaceOutputSchema>

export const ApplicationSearchSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the app.' }),
      url: Schema.String.annotate({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
      _id: Schema.String.annotate({ description: 'The ID of the app.' }),
      status: Schema.Literals(['development', 'published']).annotate({
        description:
          'The status of the app, stating it if is the development or published version.',
      }),
      createdAt: Schema.String.annotate({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
      updatedAt: Schema.String.annotate({
        description: 'States the last time the app was updated - stored in ISO format.',
      }),
      version: Schema.String.annotate({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
      tenantId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        }),
      ),
      lockedBy: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The user this app is currently being built by.',
        }),
      ),
    }),
  ),
})

export type ApplicationSearch = Schema.Schema.Type<typeof ApplicationSearchSchema>

export const WorkspaceSearchSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the app.' }),
      url: Schema.String.annotate({
        description: 'The URL by which the app is accessed, this must be URL encoded.',
      }),
      _id: Schema.String.annotate({ description: 'The ID of the app.' }),
      status: Schema.Literals(['development', 'published']).annotate({
        description:
          'The status of the app, stating it if is the development or published version.',
      }),
      createdAt: Schema.String.annotate({
        description: 'States when the app was created, will be constant. Stored in ISO format.',
      }),
      updatedAt: Schema.String.annotate({
        description: 'States the last time the app was updated - stored in ISO format.',
      }),
      version: Schema.String.annotate({
        description: 'States the version of the Budibase client this app is currently based on.',
      }),
      tenantId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'In a multi-tenant environment this will state the tenant this app is within.',
        }),
      ),
      lockedBy: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The user this app is currently being built by.',
        }),
      ),
    }),
  ),
})

export type WorkspaceSearch = Schema.Schema.Type<typeof WorkspaceSearchSchema>

export const DeploymentOutputSchema = Schema.Struct({
  data: Schema.Struct({
    _id: Schema.String.annotate({ description: 'The ID of the app.' }),
    status: Schema.Literals(['SUCCESS', 'FAILURE']).annotate({
      description: 'Status of the deployment, whether it succeeded or failed',
    }),
    appUrl: Schema.String.annotate({ description: 'The URL of the published app' }),
  }),
})

export type DeploymentOutput = Schema.Schema.Type<typeof DeploymentOutputSchema>

export const AppExportSchema = Schema.Struct({
  encryptPassword: Schema.String.annotate({
    description: 'An optional password used to encrypt the export.',
  }),
  excludeRows: Schema.Boolean.annotate({
    description: 'Set whether the internal table rows should be excluded from the export.',
  }),
})

export type AppExport = Schema.Schema.Type<typeof AppExportSchema>

export const WorkspaceExportSchema = Schema.Struct({
  encryptPassword: Schema.String.annotate({
    description: 'An optional password used to encrypt the export.',
  }),
  excludeRows: Schema.Boolean.annotate({
    description: 'Set whether the internal table rows should be excluded from the export.',
  }),
})

export type WorkspaceExport = Schema.Schema.Type<typeof WorkspaceExportSchema>

export const RowSchema = Schema.Record(
  Schema.String,
  Schema.Unknown.annotate({
    description: 'Key value properties of any type, depending on the table schema.',
  }),
).annotate({ description: 'The row to be created/updated, based on the table schema.' })

export type Row = Schema.Schema.Type<typeof RowSchema>

export const SearchOutputSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({})).annotate({
    description:
      'An array of rows, these will each contain an _id field which can be used to update or delete them.',
  }),
  bookmark: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
      description: 'If pagination in use, this should be provided.',
    }),
  ),
  hasNextPage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If pagination in use, this will determine if there is another page to fetch.',
    }),
  ),
})

export type SearchOutput = Schema.Schema.Type<typeof SearchOutputSchema>

export const RowOutputSchema = Schema.Struct({
  data: Schema.StructWithRest(
    Schema.Struct({
      _id: Schema.String.annotate({ description: 'The ID of the row.' }),
      tableId: Schema.String.annotate({ description: 'The ID of the table this row comes from.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['_id', 'tableId'].includes(key) ||
            Schema.is(
              Schema.toEncoded(
                Schema.Unknown.annotate({
                  description: 'Key value properties of any type, depending on the table schema.',
                }),
              ),
            )(value),
        ),
      ),
    )
    .annotate({ description: 'The row to be created/updated, based on the table schema.' }),
})

export type RowOutput = Schema.Schema.Type<typeof RowOutputSchema>

export const TableSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the table.' }),
  primaryDisplay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the column which should be used in relationship tags when relating to this table.',
    }),
  ),
  schema: Schema.Record(
    Schema.String,
    Schema.Union([
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('link').annotate({ description: 'A relationship column.' }),
        ),
        constraints: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            presence: Schema.optionalKey(
              Schema.Union([
                Schema.Boolean.annotate({
                  description: 'Defines whether the column is required or not.',
                }),
                Schema.Struct({
                  allowEmpty: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines whether the value is allowed to be empty or not.',
                    }),
                  ),
                }).annotate({ description: 'Defines whether the column is required or not.' }),
              ]),
            ),
            inclusion: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Defines the valid values for this column.',
              }),
            ),
          }).annotate({
            description:
              'A constraint can be applied to the column which will be validated against when a row is saved.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the column.' }),
        ),
        autocolumn: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines whether the column is automatically generated.',
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Defines the width of the column in the data UI.',
          }),
        ),
        fieldName: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The name of the column which a relationship column is related to in another table.',
          }),
        ),
        tableId: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the table which a relationship column is related to.',
          }),
        ),
        relationshipType: Schema.optionalKey(
          Schema.Literals(['one-to-many', 'many-to-one', 'many-to-many']).annotate({
            description: 'Defines the type of relationship that this column will be used for.',
          }),
        ),
        through: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
          }),
        ),
        foreignKey: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When using a SQL table that contains a one to many relationship this defines the foreign key.',
          }),
        ),
        throughFrom: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
          }),
        ),
        throughTo: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
          }),
        ),
      }),
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('formula').annotate({ description: 'A formula column.' }),
        ),
        constraints: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            presence: Schema.optionalKey(
              Schema.Union([
                Schema.Boolean.annotate({
                  description: 'Defines whether the column is required or not.',
                }),
                Schema.Struct({
                  allowEmpty: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines whether the value is allowed to be empty or not.',
                    }),
                  ),
                }).annotate({ description: 'Defines whether the column is required or not.' }),
              ]),
            ),
            inclusion: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Defines the valid values for this column.',
              }),
            ),
          }).annotate({
            description:
              'A constraint can be applied to the column which will be validated against when a row is saved.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the column.' }),
        ),
        autocolumn: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines whether the column is automatically generated.',
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Defines the width of the column in the data UI.',
          }),
        ),
        formula: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
          }),
        ),
        formulaType: Schema.optionalKey(
          Schema.Literals(['static', 'dynamic']).annotate({
            description: 'Defines whether this is a static or dynamic formula.',
          }),
        ),
      }),
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({
            description:
              'Defines the type of the column, most explain themselves, a link column is a relationship.',
          }),
        ),
        constraints: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            presence: Schema.optionalKey(
              Schema.Union([
                Schema.Boolean.annotate({
                  description: 'Defines whether the column is required or not.',
                }),
                Schema.Struct({
                  allowEmpty: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Defines whether the value is allowed to be empty or not.',
                    }),
                  ),
                }).annotate({ description: 'Defines whether the column is required or not.' }),
              ]),
            ),
            inclusion: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({
                description: 'Defines the valid values for this column.',
              }),
            ),
          }).annotate({
            description:
              'A constraint can be applied to the column which will be validated against when a row is saved.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the column.' }),
        ),
        autocolumn: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines whether the column is automatically generated.',
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Defines the width of the column in the data UI.',
          }),
        ),
      }),
    ]),
  ),
}).annotate({ description: 'The table to be created/updated.' })

export type Table = Schema.Schema.Type<typeof TableSchema>

export const TableOutputSchema = Schema.Struct({
  data: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the table.' }),
    primaryDisplay: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the column which should be used in relationship tags when relating to this table.',
      }),
    ),
    schema: Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('link').annotate({ description: 'A relationship column.' }),
          ),
          constraints: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              presence: Schema.optionalKey(
                Schema.Union([
                  Schema.Boolean.annotate({
                    description: 'Defines whether the column is required or not.',
                  }),
                  Schema.Struct({
                    allowEmpty: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines whether the value is allowed to be empty or not.',
                      }),
                    ),
                  }).annotate({ description: 'Defines whether the column is required or not.' }),
                ]),
              ),
              inclusion: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Defines the valid values for this column.',
                }),
              ),
            }).annotate({
              description:
                'A constraint can be applied to the column which will be validated against when a row is saved.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the column.' }),
          ),
          autocolumn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines whether the column is automatically generated.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Defines the width of the column in the data UI.',
            }),
          ),
          fieldName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the column which a relationship column is related to in another table.',
            }),
          ),
          tableId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the table which a relationship column is related to.',
            }),
          ),
          relationshipType: Schema.optionalKey(
            Schema.Literals(['one-to-many', 'many-to-one', 'many-to-many']).annotate({
              description: 'Defines the type of relationship that this column will be used for.',
            }),
          ),
          through: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
            }),
          ),
          foreignKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When using a SQL table that contains a one to many relationship this defines the foreign key.',
            }),
          ),
          throughFrom: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
            }),
          ),
          throughTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
            }),
          ),
        }),
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('formula').annotate({ description: 'A formula column.' }),
          ),
          constraints: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              presence: Schema.optionalKey(
                Schema.Union([
                  Schema.Boolean.annotate({
                    description: 'Defines whether the column is required or not.',
                  }),
                  Schema.Struct({
                    allowEmpty: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines whether the value is allowed to be empty or not.',
                      }),
                    ),
                  }).annotate({ description: 'Defines whether the column is required or not.' }),
                ]),
              ),
              inclusion: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Defines the valid values for this column.',
                }),
              ),
            }).annotate({
              description:
                'A constraint can be applied to the column which will be validated against when a row is saved.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the column.' }),
          ),
          autocolumn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines whether the column is automatically generated.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Defines the width of the column in the data UI.',
            }),
          ),
          formula: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
            }),
          ),
          formulaType: Schema.optionalKey(
            Schema.Literals(['static', 'dynamic']).annotate({
              description: 'Defines whether this is a static or dynamic formula.',
            }),
          ),
        }),
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Defines the type of the column, most explain themselves, a link column is a relationship.',
            }),
          ),
          constraints: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              presence: Schema.optionalKey(
                Schema.Union([
                  Schema.Boolean.annotate({
                    description: 'Defines whether the column is required or not.',
                  }),
                  Schema.Struct({
                    allowEmpty: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines whether the value is allowed to be empty or not.',
                      }),
                    ),
                  }).annotate({ description: 'Defines whether the column is required or not.' }),
                ]),
              ),
              inclusion: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Defines the valid values for this column.',
                }),
              ),
            }).annotate({
              description:
                'A constraint can be applied to the column which will be validated against when a row is saved.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the column.' }),
          ),
          autocolumn: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines whether the column is automatically generated.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Defines the width of the column in the data UI.',
            }),
          ),
        }),
      ]),
    ),
    _id: Schema.String.annotate({ description: 'The ID of the table.' }),
  }).annotate({ description: 'The table to be created/updated.' }),
})

export type TableOutput = Schema.Schema.Type<typeof TableOutputSchema>

export const TableSearchSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the table.' }),
      primaryDisplay: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the column which should be used in relationship tags when relating to this table.',
        }),
      ),
      schema: Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('link').annotate({ description: 'A relationship column.' }),
            ),
            constraints: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                presence: Schema.optionalKey(
                  Schema.Union([
                    Schema.Boolean.annotate({
                      description: 'Defines whether the column is required or not.',
                    }),
                    Schema.Struct({
                      allowEmpty: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Defines whether the value is allowed to be empty or not.',
                        }),
                      ),
                    }).annotate({ description: 'Defines whether the column is required or not.' }),
                  ]),
                ),
                inclusion: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Defines the valid values for this column.',
                  }),
                ),
              }).annotate({
                description:
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the column.' }),
            ),
            autocolumn: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines whether the column is automatically generated.',
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Defines the width of the column in the data UI.',
              }),
            ),
            fieldName: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name of the column which a relationship column is related to in another table.',
              }),
            ),
            tableId: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the table which a relationship column is related to.',
              }),
            ),
            relationshipType: Schema.optionalKey(
              Schema.Literals(['one-to-many', 'many-to-one', 'many-to-many']).annotate({
                description: 'Defines the type of relationship that this column will be used for.',
              }),
            ),
            through: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
              }),
            ),
            foreignKey: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'When using a SQL table that contains a one to many relationship this defines the foreign key.',
              }),
            ),
            throughFrom: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
              }),
            ),
            throughTo: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
              }),
            ),
          }),
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literal('formula').annotate({ description: 'A formula column.' }),
            ),
            constraints: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                presence: Schema.optionalKey(
                  Schema.Union([
                    Schema.Boolean.annotate({
                      description: 'Defines whether the column is required or not.',
                    }),
                    Schema.Struct({
                      allowEmpty: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Defines whether the value is allowed to be empty or not.',
                        }),
                      ),
                    }).annotate({ description: 'Defines whether the column is required or not.' }),
                  ]),
                ),
                inclusion: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Defines the valid values for this column.',
                  }),
                ),
              }).annotate({
                description:
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the column.' }),
            ),
            autocolumn: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines whether the column is automatically generated.',
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Defines the width of the column in the data UI.',
              }),
            ),
            formula: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
              }),
            ),
            formulaType: Schema.optionalKey(
              Schema.Literals(['static', 'dynamic']).annotate({
                description: 'Defines whether this is a static or dynamic formula.',
              }),
            ),
          }),
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'Defines the type of the column, most explain themselves, a link column is a relationship.',
              }),
            ),
            constraints: Schema.optionalKey(
              Schema.Struct({
                type: Schema.optionalKey(Schema.String),
                presence: Schema.optionalKey(
                  Schema.Union([
                    Schema.Boolean.annotate({
                      description: 'Defines whether the column is required or not.',
                    }),
                    Schema.Struct({
                      allowEmpty: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Defines whether the value is allowed to be empty or not.',
                        }),
                      ),
                    }).annotate({ description: 'Defines whether the column is required or not.' }),
                  ]),
                ),
                inclusion: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Defines the valid values for this column.',
                  }),
                ),
              }).annotate({
                description:
                  'A constraint can be applied to the column which will be validated against when a row is saved.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the column.' }),
            ),
            autocolumn: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Defines whether the column is automatically generated.',
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Defines the width of the column in the data UI.',
              }),
            ),
          }),
        ]),
      ),
      _id: Schema.String.annotate({ description: 'The ID of the table.' }),
    }).annotate({ description: 'The table to be created/updated.' }),
  ),
})

export type TableSearch = Schema.Schema.Type<typeof TableSearchSchema>

export const ExecuteQuerySchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Key value properties of any type, depending on the query output schema.',
      }),
    ).annotate({
      description:
        'This contains the required parameters for the query, this depends on query type, setup and bindings.',
    }),
  ),
  pagination: Schema.optionalKey(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The page which has been returned from a previous query.',
        }),
      ),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The number of rows to return per page.' }),
      ),
    }).annotate({
      description:
        'For supported query types (currently on REST) pagination can be performed using these properties.',
    }),
  ),
}).annotate({ description: 'The parameters required for executing a query.' })

export type ExecuteQuery = Schema.Schema.Type<typeof ExecuteQuerySchema>

export const ExecuteQueryOutputSchema = Schema.Struct({
  data: Schema.Array(Schema.Struct({})).annotate({
    description: 'The data response from the query.',
  }),
  extra: Schema.optionalKey(
    Schema.Struct({
      headers: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'If carrying out a REST request, this will contain the response headers.',
        }),
      ),
      raw: Schema.optionalKey(
        Schema.String.annotate({ description: 'The raw query response, as a string.' }),
      ),
    }).annotate({
      description: 'Extra information that is not part of the main data, e.g. headers.',
    }),
  ),
  pagination: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'If pagination is supported, this will contain the bookmark/anchor information for it.',
    }),
  ),
})

export type ExecuteQueryOutput = Schema.Schema.Type<typeof ExecuteQueryOutputSchema>

export const QuerySchema = Schema.Struct({
  _id: Schema.String.annotate({ description: 'The ID of the query.' }),
  datasourceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the datasource the query belongs to.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The bindings which are required to perform this query.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The fields that are used to perform this query, e.g. the sql statement',
    }),
  ),
  queryVerb: Schema.optionalKey(
    Schema.Literals(['create', 'read', 'update', 'delete']).annotate({
      description: 'The verb that describes this query.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The name of the query.' }),
  schema: Schema.Struct({}).annotate({
    description: 'The schema of the data returned when the query is executed.',
  }),
  transformer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The JavaScript transformer function, applied after the query responds with data.',
    }),
  ),
  readable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the query has readable data.' }),
  ),
})

export type Query = Schema.Schema.Type<typeof QuerySchema>

export const QuerySearchSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      _id: Schema.String.annotate({ description: 'The ID of the query.' }),
      datasourceId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the datasource the query belongs to.' }),
      ),
      parameters: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The bindings which are required to perform this query.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'The fields that are used to perform this query, e.g. the sql statement',
        }),
      ),
      queryVerb: Schema.optionalKey(
        Schema.Literals(['create', 'read', 'update', 'delete']).annotate({
          description: 'The verb that describes this query.',
        }),
      ),
      name: Schema.String.annotate({ description: 'The name of the query.' }),
      schema: Schema.Struct({}).annotate({
        description: 'The schema of the data returned when the query is executed.',
      }),
      transformer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The JavaScript transformer function, applied after the query responds with data.',
        }),
      ),
      readable: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the query has readable data.' }),
      ),
    }),
  ),
})

export type QuerySearch = Schema.Schema.Type<typeof QuerySearchSchema>

export const UserSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email address of the user, this must be unique.',
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literal('active').annotate({
      description: 'The status of the user, if they are active.',
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the user' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the user' }),
  ),
  forceResetPassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true forces the user to reset their password on first login.',
    }),
  ),
  builder: Schema.optionalKey(
    Schema.Struct({
      global: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to true the user will be able to build any app in the system.',
        }),
      ),
    }).annotate({
      description:
        'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Struct({
      global: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to true the user will be able to administrate the system.',
        }),
      ),
    }).annotate({
      description:
        'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
      }),
    ).annotate({
      description:
        'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
    }),
  ),
  userGroups: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isPattern(/^gr_/)))
      .check(Schema.isUnique())
      .annotate({
        description:
          "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
      }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserOutputSchema = Schema.Struct({
  data: Schema.Struct({
    email: Schema.String.annotate({
      description: 'The email address of the user, this must be unique.',
    }),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
      }),
    ),
    status: Schema.optionalKey(
      Schema.Literal('active').annotate({
        description: 'The status of the user, if they are active.',
      }),
    ),
    firstName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The first name of the user' }),
    ),
    lastName: Schema.optionalKey(
      Schema.String.annotate({ description: 'The last name of the user' }),
    ),
    forceResetPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If set to true forces the user to reset their password on first login.',
      }),
    ),
    builder: Schema.optionalKey(
      Schema.Struct({
        global: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'If set to true the user will be able to build any app in the system.',
          }),
        ),
      }).annotate({
        description:
          'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
      }),
    ),
    admin: Schema.optionalKey(
      Schema.Struct({
        global: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'If set to true the user will be able to administrate the system.',
          }),
        ),
      }).annotate({
        description:
          'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
      }),
    ),
    roles: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({
          description:
            'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
        }),
      ).annotate({
        description:
          'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
      }),
    ),
    userGroups: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^gr_/)))
        .check(Schema.isUnique())
        .annotate({ description: 'The IDs of the groups the user belongs to.' }),
    ),
    _id: Schema.String.annotate({ description: 'The ID of the user.' }),
  }),
})

export type UserOutput = Schema.Schema.Type<typeof UserOutputSchema>

export const UserSearchSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      email: Schema.String.annotate({
        description: 'The email address of the user, this must be unique.',
      }),
      password: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literal('active').annotate({
          description: 'The status of the user, if they are active.',
        }),
      ),
      firstName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The first name of the user' }),
      ),
      lastName: Schema.optionalKey(
        Schema.String.annotate({ description: 'The last name of the user' }),
      ),
      forceResetPassword: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If set to true forces the user to reset their password on first login.',
        }),
      ),
      builder: Schema.optionalKey(
        Schema.Struct({
          global: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to true the user will be able to build any app in the system.',
            }),
          ),
        }).annotate({
          description:
            'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
        }),
      ),
      admin: Schema.optionalKey(
        Schema.Struct({
          global: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set to true the user will be able to administrate the system.',
            }),
          ),
        }).annotate({
          description:
            'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
        }),
      ),
      roles: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.String.annotate({
            description:
              'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
          }),
        ).annotate({
          description:
            'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
        }),
      ),
      userGroups: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isPattern(/^gr_/)))
          .check(Schema.isUnique())
          .annotate({ description: 'The IDs of the groups the user belongs to.' }),
      ),
      _id: Schema.String.annotate({ description: 'The ID of the user.' }),
    }),
  ),
})

export type UserSearch = Schema.Schema.Type<typeof UserSearchSchema>

export const RowSearchSchema = Schema.Struct({
  query: Schema.Struct({
    allOr: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
      }),
    ),
    string: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.annotate({ description: 'The value to search for in the column.' }),
      ).annotate({
        description:
          'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
        jsonSchemaExamples: [{ columnName1: 'value', columnName2: 'value' }],
      }),
    ),
    fuzzy: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
      }),
    ),
    range: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
        jsonSchemaExamples: [{ columnName1: { low: 10, high: 20 } }],
      }),
    ),
    equal: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Searches for rows that have a column value that is exactly the value set.',
      }),
    ),
    notEqual: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Searches for any row which does not contain the specified column value.',
      }),
    ),
    empty: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
        jsonSchemaExamples: [{ columnName1: '' }],
      }),
    ),
    notEmpty: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Searches for rows which have the specified column.',
      }),
    ),
    oneOf: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
      }),
    ),
    contains: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
        jsonSchemaExamples: [{ arrayColumn: ['a', 'b'] }],
      }),
    ),
    notContains: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
        jsonSchemaExamples: [{ arrayColumn: ['a', 'b'] }],
      }),
    ),
    containsAny: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
        jsonSchemaExamples: [{ arrayColumn: ['a', 'b'] }],
      }),
    ),
  }),
  paginate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enables pagination, by default this is disabled.' }),
  ),
  bookmark: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
      description:
        'If retrieving another page, the bookmark from the previous request must be supplied.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
    }),
  ),
  sort: Schema.optionalKey(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.Literals(['ascending', 'descending']).annotate({
          description: 'The order of the sort, by default this is ascending.',
        }),
      ),
      column: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the column by which the rows will be sorted.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literals(['string', 'number']).annotate({
          description:
            'Defines whether the column should be treated as a string or as numbers when sorting.',
        }),
      ),
    }).annotate({
      description: 'A set of parameters describing the sort behaviour of the search.',
    }),
  ),
})

export type RowSearch = Schema.Schema.Type<typeof RowSearchSchema>

export const NameSearchSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'The name to be used when searching - this will be used in a case insensitive starts with match.',
  }),
})

export type NameSearch = Schema.Schema.Type<typeof NameSearchSchema>

export const RolesAssignSchema = Schema.Struct({
  appBuilder: Schema.optionalKey(
    Schema.Struct({
      appId: Schema.String.annotate({
        description: 'The app that the users should have app builder privileges granted for.',
      }),
    }).annotate({ description: 'Allow setting users to builders per app.' }),
  ),
  builder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Add/remove global builder permissions from the list of users.',
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Add/remove global admin permissions from the list of users.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Struct({
      roleId: Schema.String.annotate({
        description: 'The role ID, such as BASIC, ADMIN or a custom role ID.',
      }),
      appId: Schema.String.annotate({ description: 'The app that the role relates to.' }),
    }).annotate({ description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' }),
  ),
  userIds: Schema.Array(Schema.String).annotate({
    description: 'The user IDs to be updated to add/remove the specified roles.',
  }),
})

export type RolesAssign = Schema.Schema.Type<typeof RolesAssignSchema>

export const RolesUnAssignSchema = Schema.Struct({
  appBuilder: Schema.optionalKey(
    Schema.Struct({
      appId: Schema.String.annotate({
        description: 'The app that the users should have app builder privileges granted for.',
      }),
    }).annotate({ description: 'Allow setting users to builders per app.' }),
  ),
  builder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Add/remove global builder permissions from the list of users.',
    }),
  ),
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Add/remove global admin permissions from the list of users.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Struct({
      roleId: Schema.String.annotate({
        description: 'The role ID, such as BASIC, ADMIN or a custom role ID.',
      }),
      appId: Schema.String.annotate({ description: 'The app that the role relates to.' }),
    }).annotate({ description: 'Add/remove a per-app role, such as BASIC, ADMIN etc.' }),
  ),
  userIds: Schema.Array(Schema.String).annotate({
    description: 'The user IDs to be updated to add/remove the specified roles.',
  }),
})

export type RolesUnAssign = Schema.Schema.Type<typeof RolesUnAssignSchema>

export const RolesOutputSchema = Schema.Struct({
  data: Schema.Struct({
    userIds: Schema.Array(Schema.String).annotate({ description: "The updated users' IDs" }),
  }),
})

export type RolesOutput = Schema.Schema.Type<typeof RolesOutputSchema>

export const ViewSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the view.' }),
  tableId: Schema.String.annotate({ description: 'The ID of the table this view is based on.' }),
  type: Schema.optionalKey(
    Schema.Literal('calculation').annotate({
      description: 'The type of view - standard (empty value) or calculation.',
    }),
  ),
  primaryDisplay: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A column used to display rows from this view - usually used when rendered in tables.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({
      logicalOperator: Schema.optionalKey(
        Schema.Literals(['all', 'any']).annotate({
          description:
            'When using groups this defines whether all of the filters must match, or only one of them.',
        }),
      ),
      onEmptyFilter: Schema.optionalKey(
        Schema.Literals(['all', 'none']).annotate({
          description: 'If no filters match, should the view return all rows, or no rows.',
        }),
      ),
      groups: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            logicalOperator: Schema.optionalKey(
              Schema.Literals(['all', 'any']).annotate({
                description:
                  'When using groups this defines whether all of the filters must match, or only one of them.',
              }),
            ),
            filters: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  operator: Schema.optionalKey(
                    Schema.Literals([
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
                    ]).annotate({
                      description: 'The type of search operation which is being performed.',
                    }),
                  ),
                  field: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The field in the view to perform the search on.',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Union([
                      Schema.String,
                      Schema.Number,
                      Schema.Boolean,
                      Schema.Struct({}),
                      Schema.Array(Schema.Unknown),
                    ]).annotate({
                      description:
                        'The value to search for - the type will depend on the operator in use.',
                    }),
                  ),
                }),
              ).annotate({ description: 'A list of filters to apply' }),
            ),
            groups: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  logicalOperator: Schema.optionalKey(
                    Schema.Literals(['all', 'any']).annotate({
                      description:
                        'When using groups this defines whether all of the filters must match, or only one of them.',
                    }),
                  ),
                  filters: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        operator: Schema.optionalKey(
                          Schema.Literals([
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
                          ]).annotate({
                            description: 'The type of search operation which is being performed.',
                          }),
                        ),
                        field: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The field in the view to perform the search on.',
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.Union([
                            Schema.String,
                            Schema.Number,
                            Schema.Boolean,
                            Schema.Struct({}),
                            Schema.Array(Schema.Unknown),
                          ]).annotate({
                            description:
                              'The value to search for - the type will depend on the operator in use.',
                          }),
                        ),
                      }),
                    ).annotate({ description: 'A list of filters to apply' }),
                  ),
                }),
              ).annotate({ description: 'A grouping of filters to be applied.' }),
            ),
          }),
        ).annotate({ description: 'A grouping of filters to be applied.' }),
      ),
    }).annotate({ description: 'Search parameters for view' }),
  ),
  sort: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        field: Schema.String.annotate({
          description: 'The field from the table/view schema to sort on.',
        }),
        order: Schema.optionalKey(
          Schema.Literals(['ascending', 'descending']).annotate({
            description: 'The order in which to sort.',
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['string', 'number']).annotate({
            description: 'The type of sort to perform (by number, or by alphabetically).',
          }),
        ),
      }),
      Schema.Array(
        Schema.Struct({
          field: Schema.String.annotate({
            description: 'The field from the table/view schema to sort on.',
          }),
          order: Schema.optionalKey(
            Schema.Literals(['ascending', 'descending']).annotate({
              description: 'The order in which to sort.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['string', 'number']).annotate({
              description: 'The type of sort to perform (by number, or by alphabetically).',
            }),
          ),
        }),
      ),
    ]),
  ),
  schema: Schema.Record(
    Schema.String,
    Schema.Union([
      Schema.Struct({
        visible: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
          }),
        ),
        readonly: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
          }),
        ),
        order: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A number defining where the column shows up in tables, lowest being first.',
          }),
        ),
        width: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A width for the column, defined in pixels - this affects rendering in tables.',
          }),
        ),
        column: Schema.optionalKey(
          Schema.Array(Schema.Struct({ readonly: Schema.optionalKey(Schema.Boolean) })).annotate({
            description:
              'If this is a relationship column, we can set the columns we wish to include',
          }),
        ),
      }),
      Schema.Struct({
        calculationType: Schema.optionalKey(
          Schema.Literals(['sum', 'avg', 'count', 'min', 'max']).annotate({
            description:
              'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
          }),
        ),
        field: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The field from the table to perform the calculation on.',
          }),
        ),
        distinct: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Can be used in tandem with the count calculation type, to count unique entries.',
          }),
        ),
      }),
    ]),
  ),
}).annotate({ description: 'The view to be created/updated.' })

export type View = Schema.Schema.Type<typeof ViewSchema>

export const ViewOutputSchema = Schema.Struct({
  data: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the view.' }),
    tableId: Schema.String.annotate({ description: 'The ID of the table this view is based on.' }),
    type: Schema.optionalKey(
      Schema.Literal('calculation').annotate({
        description: 'The type of view - standard (empty value) or calculation.',
      }),
    ),
    primaryDisplay: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A column used to display rows from this view - usually used when rendered in tables.',
      }),
    ),
    query: Schema.optionalKey(
      Schema.Struct({
        logicalOperator: Schema.optionalKey(
          Schema.Literals(['all', 'any']).annotate({
            description:
              'When using groups this defines whether all of the filters must match, or only one of them.',
          }),
        ),
        onEmptyFilter: Schema.optionalKey(
          Schema.Literals(['all', 'none']).annotate({
            description: 'If no filters match, should the view return all rows, or no rows.',
          }),
        ),
        groups: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              logicalOperator: Schema.optionalKey(
                Schema.Literals(['all', 'any']).annotate({
                  description:
                    'When using groups this defines whether all of the filters must match, or only one of them.',
                }),
              ),
              filters: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    operator: Schema.optionalKey(
                      Schema.Literals([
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
                      ]).annotate({
                        description: 'The type of search operation which is being performed.',
                      }),
                    ),
                    field: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The field in the view to perform the search on.',
                      }),
                    ),
                    value: Schema.optionalKey(
                      Schema.Union([
                        Schema.String,
                        Schema.Number,
                        Schema.Boolean,
                        Schema.Struct({}),
                        Schema.Array(Schema.Unknown),
                      ]).annotate({
                        description:
                          'The value to search for - the type will depend on the operator in use.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'A list of filters to apply' }),
              ),
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    logicalOperator: Schema.optionalKey(
                      Schema.Literals(['all', 'any']).annotate({
                        description:
                          'When using groups this defines whether all of the filters must match, or only one of them.',
                      }),
                    ),
                    filters: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          operator: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({
                              description: 'The type of search operation which is being performed.',
                            }),
                          ),
                          field: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The field in the view to perform the search on.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Union([
                              Schema.String,
                              Schema.Number,
                              Schema.Boolean,
                              Schema.Struct({}),
                              Schema.Array(Schema.Unknown),
                            ]).annotate({
                              description:
                                'The value to search for - the type will depend on the operator in use.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'A list of filters to apply' }),
                    ),
                  }),
                ).annotate({ description: 'A grouping of filters to be applied.' }),
              ),
            }),
          ).annotate({ description: 'A grouping of filters to be applied.' }),
        ),
      }).annotate({ description: 'Search parameters for view' }),
    ),
    sort: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          field: Schema.String.annotate({
            description: 'The field from the table/view schema to sort on.',
          }),
          order: Schema.optionalKey(
            Schema.Literals(['ascending', 'descending']).annotate({
              description: 'The order in which to sort.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['string', 'number']).annotate({
              description: 'The type of sort to perform (by number, or by alphabetically).',
            }),
          ),
        }),
        Schema.Array(
          Schema.Struct({
            field: Schema.String.annotate({
              description: 'The field from the table/view schema to sort on.',
            }),
            order: Schema.optionalKey(
              Schema.Literals(['ascending', 'descending']).annotate({
                description: 'The order in which to sort.',
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['string', 'number']).annotate({
                description: 'The type of sort to perform (by number, or by alphabetically).',
              }),
            ),
          }),
        ),
      ]),
    ),
    schema: Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.Struct({
          visible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
            }),
          ),
          readonly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A number defining where the column shows up in tables, lowest being first.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A width for the column, defined in pixels - this affects rendering in tables.',
            }),
          ),
          column: Schema.optionalKey(
            Schema.Array(Schema.Struct({ readonly: Schema.optionalKey(Schema.Boolean) })).annotate({
              description:
                'If this is a relationship column, we can set the columns we wish to include',
            }),
          ),
        }),
        Schema.Struct({
          calculationType: Schema.optionalKey(
            Schema.Literals(['sum', 'avg', 'count', 'min', 'max']).annotate({
              description:
                'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
            }),
          ),
          field: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field from the table to perform the calculation on.',
            }),
          ),
          distinct: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Can be used in tandem with the count calculation type, to count unique entries.',
            }),
          ),
        }),
      ]),
    ),
    id: Schema.String.annotate({ description: 'The ID of the view.' }),
  }).annotate({ description: 'The view to be created/updated.' }),
})

export type ViewOutput = Schema.Schema.Type<typeof ViewOutputSchema>

export const ViewSearchSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the view.' }),
      tableId: Schema.String.annotate({
        description: 'The ID of the table this view is based on.',
      }),
      type: Schema.optionalKey(
        Schema.Literal('calculation').annotate({
          description: 'The type of view - standard (empty value) or calculation.',
        }),
      ),
      primaryDisplay: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A column used to display rows from this view - usually used when rendered in tables.',
        }),
      ),
      query: Schema.optionalKey(
        Schema.Struct({
          logicalOperator: Schema.optionalKey(
            Schema.Literals(['all', 'any']).annotate({
              description:
                'When using groups this defines whether all of the filters must match, or only one of them.',
            }),
          ),
          onEmptyFilter: Schema.optionalKey(
            Schema.Literals(['all', 'none']).annotate({
              description: 'If no filters match, should the view return all rows, or no rows.',
            }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                logicalOperator: Schema.optionalKey(
                  Schema.Literals(['all', 'any']).annotate({
                    description:
                      'When using groups this defines whether all of the filters must match, or only one of them.',
                  }),
                ),
                filters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      operator: Schema.optionalKey(
                        Schema.Literals([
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
                        ]).annotate({
                          description: 'The type of search operation which is being performed.',
                        }),
                      ),
                      field: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The field in the view to perform the search on.',
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Union([
                          Schema.String,
                          Schema.Number,
                          Schema.Boolean,
                          Schema.Struct({}),
                          Schema.Array(Schema.Unknown),
                        ]).annotate({
                          description:
                            'The value to search for - the type will depend on the operator in use.',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'A list of filters to apply' }),
                ),
                groups: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      logicalOperator: Schema.optionalKey(
                        Schema.Literals(['all', 'any']).annotate({
                          description:
                            'When using groups this defines whether all of the filters must match, or only one of them.',
                        }),
                      ),
                      filters: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            operator: Schema.optionalKey(
                              Schema.Literals([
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
                              ]).annotate({
                                description:
                                  'The type of search operation which is being performed.',
                              }),
                            ),
                            field: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The field in the view to perform the search on.',
                              }),
                            ),
                            value: Schema.optionalKey(
                              Schema.Union([
                                Schema.String,
                                Schema.Number,
                                Schema.Boolean,
                                Schema.Struct({}),
                                Schema.Array(Schema.Unknown),
                              ]).annotate({
                                description:
                                  'The value to search for - the type will depend on the operator in use.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'A list of filters to apply' }),
                      ),
                    }),
                  ).annotate({ description: 'A grouping of filters to be applied.' }),
                ),
              }),
            ).annotate({ description: 'A grouping of filters to be applied.' }),
          ),
        }).annotate({ description: 'Search parameters for view' }),
      ),
      sort: Schema.optionalKey(
        Schema.Union([
          Schema.Struct({
            field: Schema.String.annotate({
              description: 'The field from the table/view schema to sort on.',
            }),
            order: Schema.optionalKey(
              Schema.Literals(['ascending', 'descending']).annotate({
                description: 'The order in which to sort.',
              }),
            ),
            type: Schema.optionalKey(
              Schema.Literals(['string', 'number']).annotate({
                description: 'The type of sort to perform (by number, or by alphabetically).',
              }),
            ),
          }),
          Schema.Array(
            Schema.Struct({
              field: Schema.String.annotate({
                description: 'The field from the table/view schema to sort on.',
              }),
              order: Schema.optionalKey(
                Schema.Literals(['ascending', 'descending']).annotate({
                  description: 'The order in which to sort.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['string', 'number']).annotate({
                  description: 'The type of sort to perform (by number, or by alphabetically).',
                }),
              ),
            }),
          ),
        ]),
      ),
      schema: Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Struct({
            visible: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
              }),
            ),
            readonly: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
              }),
            ),
            order: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'A number defining where the column shows up in tables, lowest being first.',
              }),
            ),
            width: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'A width for the column, defined in pixels - this affects rendering in tables.',
              }),
            ),
            column: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ readonly: Schema.optionalKey(Schema.Boolean) }),
              ).annotate({
                description:
                  'If this is a relationship column, we can set the columns we wish to include',
              }),
            ),
          }),
          Schema.Struct({
            calculationType: Schema.optionalKey(
              Schema.Literals(['sum', 'avg', 'count', 'min', 'max']).annotate({
                description:
                  'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
              }),
            ),
            field: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The field from the table to perform the calculation on.',
              }),
            ),
            distinct: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Can be used in tandem with the count calculation type, to count unique entries.',
              }),
            ),
          }),
        ]),
      ),
      id: Schema.String.annotate({ description: 'The ID of the view.' }),
    }).annotate({ description: 'The view to be created/updated.' }),
  ),
})

export type ViewSearch = Schema.Schema.Type<typeof ViewSearchSchema>

export const UserGroupListSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      _id: Schema.String.annotate({
        description: "The group ID to use in a user's userGroups array.",
      }),
      name: Schema.String.annotate({ description: "The group's name." }),
      isDefault: Schema.Boolean.annotate({
        description: 'Whether new users are automatically assigned to this group.',
      }),
      managedByScim: Schema.Boolean.annotate({
        description:
          'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
      }),
    }),
  ),
})

export type UserGroupList = Schema.Schema.Type<typeof UserGroupListSchema>

export const AppIdParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
)
export const AppIdUrlParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
)
export const QueryIdParamsSchema = Schema.String
export const RowIdParamsSchema = Schema.String
export const TableIdParamsSchema = Schema.String
export const UserIdParamsSchema = Schema.String
export const ViewIdParamsSchema = Schema.String
export const WorkspaceIdParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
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

export const postApplicationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationSchema),
  response: Schema.toStandardSchemaV1(ApplicationOutputSchema),
})

export const getApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationOutputSchema),
})

export const putApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ApplicationSchema),
  response: Schema.toStandardSchemaV1(ApplicationOutputSchema),
})

export const deleteApplicationsAppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationOutputSchema),
})

export const postApplicationsAppIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
})

export const postApplicationsAppIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentOutputSchema),
})

export const postApplicationsAppIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      encryptedPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'Password for the export if it is encrypted.' }),
      ),
      appExport: Schema.instanceOf(File).annotate({ description: 'The app export to import.' }),
    }),
  ),
})

export const postApplicationsAppIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('{{appId}}'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(AppExportSchema),
})

export const postApplicationsSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NameSearchSchema),
  response: Schema.toStandardSchemaV1(ApplicationSearchSchema),
})

export const getMetricsHandler = defineHandler({})

export const postQueriesQueryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ queryId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExecuteQuerySchema),
  response: Schema.toStandardSchemaV1(ExecuteQueryOutputSchema),
})

export const postQueriesSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NameSearchSchema),
  response: Schema.toStandardSchemaV1(QuerySearchSchema),
})

export const postRolesAssignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RolesAssignSchema),
  response: Schema.toStandardSchemaV1(RolesOutputSchema),
})

export const postRolesUnassignHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RolesUnAssignSchema),
  response: Schema.toStandardSchemaV1(RolesOutputSchema),
})

export const postTablesTableIdRowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RowSchema),
  response: Schema.toStandardSchemaV1(RowOutputSchema),
})

export const getTablesTableIdRowsRowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RowOutputSchema),
})

export const putTablesTableIdRowsRowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RowSchema),
  response: Schema.toStandardSchemaV1(RowOutputSchema),
})

export const deleteTablesTableIdRowsRowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String, rowId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RowOutputSchema),
})

export const postTablesTableIdRowsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RowSearchSchema),
  response: Schema.toStandardSchemaV1(SearchOutputSchema),
})

export const postTablesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TableSchema),
  response: Schema.toStandardSchemaV1(TableOutputSchema),
})

export const getTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableOutputSchema),
})

export const putTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TableSchema),
  response: Schema.toStandardSchemaV1(TableOutputSchema),
})

export const deleteTablesTableIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tableId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TableOutputSchema),
})

export const postTablesSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NameSearchSchema),
  response: Schema.toStandardSchemaV1(TableSearchSchema),
})

export const postUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserOutputSchema),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserOutputSchema),
})

export const putUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserOutputSchema),
})

export const deleteUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  response: Schema.toStandardSchemaV1(UserOutputSchema),
})

export const postUsersSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NameSearchSchema),
  response: Schema.toStandardSchemaV1(UserSearchSchema),
})

export const postViewsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ViewSchema),
  response: Schema.toStandardSchemaV1(ViewOutputSchema),
})

export const getViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ViewOutputSchema),
})

export const putViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(ViewSchema),
  response: Schema.toStandardSchemaV1(ViewOutputSchema),
})

export const deleteViewsViewIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ViewOutputSchema),
})

export const postViewsSearchHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NameSearchSchema),
  response: Schema.toStandardSchemaV1(ViewSearchSchema),
})

export const postViewsViewIdRowsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ viewId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-budibase-app-id': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{appId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RowSearchSchema),
  response: Schema.toStandardSchemaV1(SearchOutputSchema),
})

export const postWorkspacesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WorkspaceSchema),
  response: Schema.toStandardSchemaV1(WorkspaceOutputSchema),
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkspaceOutputSchema),
})

export const putWorkspacesWorkspaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkspaceSchema),
  response: Schema.toStandardSchemaV1(WorkspaceOutputSchema),
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkspaceOutputSchema),
})

export const postWorkspacesWorkspaceIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentOutputSchema),
})

export const postWorkspacesWorkspaceIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
})

export const postWorkspacesWorkspaceIdImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      encryptedPassword: Schema.optionalKey(
        Schema.String.annotate({ description: 'Password for the file if it is encrypted.' }),
      ),
      file: Schema.instanceOf(File).annotate({ description: 'The export to import.' }),
    }),
  ),
})

export const postWorkspacesWorkspaceIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(WorkspaceExportSchema),
})

export const getWorkspacesWorkspaceIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workspaceId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('{{workspaceId}}')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserGroupListSchema),
})

export const postWorkspacesSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NameSearchSchema),
  response: Schema.toStandardSchemaV1(WorkspaceSearchSchema),
})
