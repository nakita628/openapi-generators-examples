import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationSchema = type({
  name: type('string').describe('The name of the app.'),
  'url?': type('string').describe(
    'The URL by which the app is accessed, this must be URL encoded.',
  ),
})

export type Application = typeof ApplicationSchema.infer

export const WorkspaceSchema = type({
  name: type('string').describe('The name of the app.'),
  'url?': type('string').describe(
    'The URL by which the app is accessed, this must be URL encoded.',
  ),
})

export type Workspace = typeof WorkspaceSchema.infer

export const ApplicationOutputSchema = type({
  data: type({
    name: type('string').describe('The name of the app.'),
    url: type('string').describe('The URL by which the app is accessed, this must be URL encoded.'),
    _id: type('string').describe('The ID of the app.'),
    status: type("'development' | 'published'").describe(
      'The status of the app, stating it if is the development or published version.',
    ),
    createdAt: type('string').describe(
      'States when the app was created, will be constant. Stored in ISO format.',
    ),
    updatedAt: type('string').describe(
      'States the last time the app was updated - stored in ISO format.',
    ),
    version: type('string').describe(
      'States the version of the Budibase client this app is currently based on.',
    ),
    'tenantId?': type('string').describe(
      'In a multi-tenant environment this will state the tenant this app is within.',
    ),
    'lockedBy?': type({}).describe('The user this app is currently being built by.'),
  }),
})

export type ApplicationOutput = typeof ApplicationOutputSchema.infer

export const WorkspaceOutputSchema = type({
  data: type({
    name: type('string').describe('The name of the app.'),
    url: type('string').describe('The URL by which the app is accessed, this must be URL encoded.'),
    _id: type('string').describe('The ID of the app.'),
    status: type("'development' | 'published'").describe(
      'The status of the app, stating it if is the development or published version.',
    ),
    createdAt: type('string').describe(
      'States when the app was created, will be constant. Stored in ISO format.',
    ),
    updatedAt: type('string').describe(
      'States the last time the app was updated - stored in ISO format.',
    ),
    version: type('string').describe(
      'States the version of the Budibase client this app is currently based on.',
    ),
    'tenantId?': type('string').describe(
      'In a multi-tenant environment this will state the tenant this app is within.',
    ),
    'lockedBy?': type({}).describe('The user this app is currently being built by.'),
  }),
})

export type WorkspaceOutput = typeof WorkspaceOutputSchema.infer

export const ApplicationSearchSchema = type({
  data: type(
    type({
      name: type('string').describe('The name of the app.'),
      url: type('string').describe(
        'The URL by which the app is accessed, this must be URL encoded.',
      ),
      _id: type('string').describe('The ID of the app.'),
      status: type("'development' | 'published'").describe(
        'The status of the app, stating it if is the development or published version.',
      ),
      createdAt: type('string').describe(
        'States when the app was created, will be constant. Stored in ISO format.',
      ),
      updatedAt: type('string').describe(
        'States the last time the app was updated - stored in ISO format.',
      ),
      version: type('string').describe(
        'States the version of the Budibase client this app is currently based on.',
      ),
      'tenantId?': type('string').describe(
        'In a multi-tenant environment this will state the tenant this app is within.',
      ),
      'lockedBy?': type({}).describe('The user this app is currently being built by.'),
    }),
  ).array(),
})

export type ApplicationSearch = typeof ApplicationSearchSchema.infer

export const WorkspaceSearchSchema = type({
  data: type(
    type({
      name: type('string').describe('The name of the app.'),
      url: type('string').describe(
        'The URL by which the app is accessed, this must be URL encoded.',
      ),
      _id: type('string').describe('The ID of the app.'),
      status: type("'development' | 'published'").describe(
        'The status of the app, stating it if is the development or published version.',
      ),
      createdAt: type('string').describe(
        'States when the app was created, will be constant. Stored in ISO format.',
      ),
      updatedAt: type('string').describe(
        'States the last time the app was updated - stored in ISO format.',
      ),
      version: type('string').describe(
        'States the version of the Budibase client this app is currently based on.',
      ),
      'tenantId?': type('string').describe(
        'In a multi-tenant environment this will state the tenant this app is within.',
      ),
      'lockedBy?': type({}).describe('The user this app is currently being built by.'),
    }),
  ).array(),
})

export type WorkspaceSearch = typeof WorkspaceSearchSchema.infer

export const DeploymentOutputSchema = type({
  data: type({
    _id: type('string').describe('The ID of the app.'),
    status: type("'SUCCESS' | 'FAILURE'").describe(
      'Status of the deployment, whether it succeeded or failed',
    ),
    appUrl: type('string').describe('The URL of the published app'),
  }),
})

export type DeploymentOutput = typeof DeploymentOutputSchema.infer

export const AppExportSchema = type({
  encryptPassword: type('string').describe('An optional password used to encrypt the export.'),
  excludeRows: type('boolean').describe(
    'Set whether the internal table rows should be excluded from the export.',
  ),
})

export type AppExport = typeof AppExportSchema.infer

export const WorkspaceExportSchema = type({
  encryptPassword: type('string').describe('An optional password used to encrypt the export.'),
  excludeRows: type('boolean').describe(
    'Set whether the internal table rows should be excluded from the export.',
  ),
})

export type WorkspaceExport = typeof WorkspaceExportSchema.infer

export const RowSchema = type({
  '[string]': type('unknown').describe(
    'Key value properties of any type, depending on the table schema.',
  ),
}).describe('The row to be created/updated, based on the table schema.')

export type Row = typeof RowSchema.infer

export const SearchOutputSchema = type({
  data: type(type({}))
    .array()
    .describe(
      'An array of rows, these will each contain an _id field which can be used to update or delete them.',
    ),
  'bookmark?': type('string | number.integer').describe(
    'If pagination in use, this should be provided.',
  ),
  'hasNextPage?': type('boolean').describe(
    'If pagination in use, this will determine if there is another page to fetch.',
  ),
})

export type SearchOutput = typeof SearchOutputSchema.infer

export const RowOutputSchema = type({
  data: type({
    _id: type('string').describe('The ID of the row.'),
    tableId: type('string').describe('The ID of the table this row comes from.'),
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['_id', 'tableId'].includes(key) ||
          type('unknown')
            .describe('Key value properties of any type, depending on the table schema.')
            .allows(value),
      ),
    )
    .describe('The row to be created/updated, based on the table schema.'),
})

export type RowOutput = typeof RowOutputSchema.infer

export const TableSchema = type({
  name: type('string').describe('The name of the table.'),
  'primaryDisplay?': type('string').describe(
    'The name of the column which should be used in relationship tags when relating to this table.',
  ),
  schema: type({
    '[string]': type(
      type(
        type({
          'type?': type("'link'").describe('A relationship column.'),
          'constraints?': type({
            'type?': 'string',
            'presence?': type(
              type('boolean').describe('Defines whether the column is required or not.'),
            ).or(
              type({
                'allowEmpty?': type('boolean').describe(
                  'Defines whether the value is allowed to be empty or not.',
                ),
              }).describe('Defines whether the column is required or not.'),
            ),
            'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
          }).describe(
            'A constraint can be applied to the column which will be validated against when a row is saved.',
          ),
          'name?': type('string').describe('The name of the column.'),
          'autocolumn?': type('boolean').describe(
            'Defines whether the column is automatically generated.',
          ),
          'width?': type('number').describe('Defines the width of the column in the data UI.'),
          'fieldName?': type('string').describe(
            'The name of the column which a relationship column is related to in another table.',
          ),
          'tableId?': type('string').describe(
            'The ID of the table which a relationship column is related to.',
          ),
          'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
            'Defines the type of relationship that this column will be used for.',
          ),
          'through?': type('string').describe(
            'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
          ),
          'foreignKey?': type('string').describe(
            'When using a SQL table that contains a one to many relationship this defines the foreign key.',
          ),
          'throughFrom?': type('string').describe(
            'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
          ),
          'throughTo?': type('string').describe(
            'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
          ),
        }),
      ).or(
        type({
          'type?': type("'formula'").describe('A formula column.'),
          'constraints?': type({
            'type?': 'string',
            'presence?': type(
              type('boolean').describe('Defines whether the column is required or not.'),
            ).or(
              type({
                'allowEmpty?': type('boolean').describe(
                  'Defines whether the value is allowed to be empty or not.',
                ),
              }).describe('Defines whether the column is required or not.'),
            ),
            'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
          }).describe(
            'A constraint can be applied to the column which will be validated against when a row is saved.',
          ),
          'name?': type('string').describe('The name of the column.'),
          'autocolumn?': type('boolean').describe(
            'Defines whether the column is automatically generated.',
          ),
          'width?': type('number').describe('Defines the width of the column in the data UI.'),
          'formula?': type('string').describe(
            'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
          ),
          'formulaType?': type("'static' | 'dynamic'").describe(
            'Defines whether this is a static or dynamic formula.',
          ),
        }),
      ),
    ).or(
      type({
        'type?': type
          .enumerated(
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
          )
          .describe(
            'Defines the type of the column, most explain themselves, a link column is a relationship.',
          ),
        'constraints?': type({
          'type?': 'string',
          'presence?': type(
            type('boolean').describe('Defines whether the column is required or not.'),
          ).or(
            type({
              'allowEmpty?': type('boolean').describe(
                'Defines whether the value is allowed to be empty or not.',
              ),
            }).describe('Defines whether the column is required or not.'),
          ),
          'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
        }).describe(
          'A constraint can be applied to the column which will be validated against when a row is saved.',
        ),
        'name?': type('string').describe('The name of the column.'),
        'autocolumn?': type('boolean').describe(
          'Defines whether the column is automatically generated.',
        ),
        'width?': type('number').describe('Defines the width of the column in the data UI.'),
      }),
    ),
  }),
}).describe('The table to be created/updated.')

export type Table = typeof TableSchema.infer

export const TableOutputSchema = type({
  data: type({
    name: type('string').describe('The name of the table.'),
    'primaryDisplay?': type('string').describe(
      'The name of the column which should be used in relationship tags when relating to this table.',
    ),
    schema: type({
      '[string]': type(
        type(
          type({
            'type?': type("'link'").describe('A relationship column.'),
            'constraints?': type({
              'type?': 'string',
              'presence?': type(
                type('boolean').describe('Defines whether the column is required or not.'),
              ).or(
                type({
                  'allowEmpty?': type('boolean').describe(
                    'Defines whether the value is allowed to be empty or not.',
                  ),
                }).describe('Defines whether the column is required or not.'),
              ),
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
            }).describe(
              'A constraint can be applied to the column which will be validated against when a row is saved.',
            ),
            'name?': type('string').describe('The name of the column.'),
            'autocolumn?': type('boolean').describe(
              'Defines whether the column is automatically generated.',
            ),
            'width?': type('number').describe('Defines the width of the column in the data UI.'),
            'fieldName?': type('string').describe(
              'The name of the column which a relationship column is related to in another table.',
            ),
            'tableId?': type('string').describe(
              'The ID of the table which a relationship column is related to.',
            ),
            'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
              'Defines the type of relationship that this column will be used for.',
            ),
            'through?': type('string').describe(
              'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
            ),
            'foreignKey?': type('string').describe(
              'When using a SQL table that contains a one to many relationship this defines the foreign key.',
            ),
            'throughFrom?': type('string').describe(
              'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
            ),
            'throughTo?': type('string').describe(
              'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
            ),
          }),
        ).or(
          type({
            'type?': type("'formula'").describe('A formula column.'),
            'constraints?': type({
              'type?': 'string',
              'presence?': type(
                type('boolean').describe('Defines whether the column is required or not.'),
              ).or(
                type({
                  'allowEmpty?': type('boolean').describe(
                    'Defines whether the value is allowed to be empty or not.',
                  ),
                }).describe('Defines whether the column is required or not.'),
              ),
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
            }).describe(
              'A constraint can be applied to the column which will be validated against when a row is saved.',
            ),
            'name?': type('string').describe('The name of the column.'),
            'autocolumn?': type('boolean').describe(
              'Defines whether the column is automatically generated.',
            ),
            'width?': type('number').describe('Defines the width of the column in the data UI.'),
            'formula?': type('string').describe(
              'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
            ),
            'formulaType?': type("'static' | 'dynamic'").describe(
              'Defines whether this is a static or dynamic formula.',
            ),
          }),
        ),
      ).or(
        type({
          'type?': type
            .enumerated(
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
            )
            .describe(
              'Defines the type of the column, most explain themselves, a link column is a relationship.',
            ),
          'constraints?': type({
            'type?': 'string',
            'presence?': type(
              type('boolean').describe('Defines whether the column is required or not.'),
            ).or(
              type({
                'allowEmpty?': type('boolean').describe(
                  'Defines whether the value is allowed to be empty or not.',
                ),
              }).describe('Defines whether the column is required or not.'),
            ),
            'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
          }).describe(
            'A constraint can be applied to the column which will be validated against when a row is saved.',
          ),
          'name?': type('string').describe('The name of the column.'),
          'autocolumn?': type('boolean').describe(
            'Defines whether the column is automatically generated.',
          ),
          'width?': type('number').describe('Defines the width of the column in the data UI.'),
        }),
      ),
    }),
    _id: type('string').describe('The ID of the table.'),
  }).describe('The table to be created/updated.'),
})

export type TableOutput = typeof TableOutputSchema.infer

export const TableSearchSchema = type({
  data: type(
    type({
      name: type('string').describe('The name of the table.'),
      'primaryDisplay?': type('string').describe(
        'The name of the column which should be used in relationship tags when relating to this table.',
      ),
      schema: type({
        '[string]': type(
          type(
            type({
              'type?': type("'link'").describe('A relationship column.'),
              'constraints?': type({
                'type?': 'string',
                'presence?': type(
                  type('boolean').describe('Defines whether the column is required or not.'),
                ).or(
                  type({
                    'allowEmpty?': type('boolean').describe(
                      'Defines whether the value is allowed to be empty or not.',
                    ),
                  }).describe('Defines whether the column is required or not.'),
                ),
                'inclusion?': type('unknown[]').describe(
                  'Defines the valid values for this column.',
                ),
              }).describe(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
              'name?': type('string').describe('The name of the column.'),
              'autocolumn?': type('boolean').describe(
                'Defines whether the column is automatically generated.',
              ),
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
              'fieldName?': type('string').describe(
                'The name of the column which a relationship column is related to in another table.',
              ),
              'tableId?': type('string').describe(
                'The ID of the table which a relationship column is related to.',
              ),
              'relationshipType?': type("'one-to-many' | 'many-to-one' | 'many-to-many'").describe(
                'Defines the type of relationship that this column will be used for.',
              ),
              'through?': type('string').describe(
                'When using a SQL table that contains many to many relationships this defines the table the relationships are linked through.',
              ),
              'foreignKey?': type('string').describe(
                'When using a SQL table that contains a one to many relationship this defines the foreign key.',
              ),
              'throughFrom?': type('string').describe(
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for this table.',
              ),
              'throughTo?': type('string').describe(
                'When using a SQL table that utilises a through table, this defines the primary key in the through table for the related table.',
              ),
            }),
          ).or(
            type({
              'type?': type("'formula'").describe('A formula column.'),
              'constraints?': type({
                'type?': 'string',
                'presence?': type(
                  type('boolean').describe('Defines whether the column is required or not.'),
                ).or(
                  type({
                    'allowEmpty?': type('boolean').describe(
                      'Defines whether the value is allowed to be empty or not.',
                    ),
                  }).describe('Defines whether the column is required or not.'),
                ),
                'inclusion?': type('unknown[]').describe(
                  'Defines the valid values for this column.',
                ),
              }).describe(
                'A constraint can be applied to the column which will be validated against when a row is saved.',
              ),
              'name?': type('string').describe('The name of the column.'),
              'autocolumn?': type('boolean').describe(
                'Defines whether the column is automatically generated.',
              ),
              'width?': type('number').describe('Defines the width of the column in the data UI.'),
              'formula?': type('string').describe(
                'Defines a Handlebars or JavaScript formula to use, note that Javascript formulas are expected to be provided in the base64 format.',
              ),
              'formulaType?': type("'static' | 'dynamic'").describe(
                'Defines whether this is a static or dynamic formula.',
              ),
            }),
          ),
        ).or(
          type({
            'type?': type
              .enumerated(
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
              )
              .describe(
                'Defines the type of the column, most explain themselves, a link column is a relationship.',
              ),
            'constraints?': type({
              'type?': 'string',
              'presence?': type(
                type('boolean').describe('Defines whether the column is required or not.'),
              ).or(
                type({
                  'allowEmpty?': type('boolean').describe(
                    'Defines whether the value is allowed to be empty or not.',
                  ),
                }).describe('Defines whether the column is required or not.'),
              ),
              'inclusion?': type('unknown[]').describe('Defines the valid values for this column.'),
            }).describe(
              'A constraint can be applied to the column which will be validated against when a row is saved.',
            ),
            'name?': type('string').describe('The name of the column.'),
            'autocolumn?': type('boolean').describe(
              'Defines whether the column is automatically generated.',
            ),
            'width?': type('number').describe('Defines the width of the column in the data UI.'),
          }),
        ),
      }),
      _id: type('string').describe('The ID of the table.'),
    }).describe('The table to be created/updated.'),
  ).array(),
})

export type TableSearch = typeof TableSearchSchema.infer

export const ExecuteQuerySchema = type({
  'parameters?': type({
    '[string]': type('unknown').describe(
      'Key value properties of any type, depending on the query output schema.',
    ),
  }).describe(
    'This contains the required parameters for the query, this depends on query type, setup and bindings.',
  ),
  'pagination?': type({
    'page?': type('string').describe('The page which has been returned from a previous query.'),
    'limit?': type('number').describe('The number of rows to return per page.'),
  }).describe(
    'For supported query types (currently on REST) pagination can be performed using these properties.',
  ),
}).describe('The parameters required for executing a query.')

export type ExecuteQuery = typeof ExecuteQuerySchema.infer

export const ExecuteQueryOutputSchema = type({
  data: type(type({})).array().describe('The data response from the query.'),
  'extra?': type({
    'headers?': type({}).describe(
      'If carrying out a REST request, this will contain the response headers.',
    ),
    'raw?': type('string').describe('The raw query response, as a string.'),
  }).describe('Extra information that is not part of the main data, e.g. headers.'),
  'pagination?': type({}).describe(
    'If pagination is supported, this will contain the bookmark/anchor information for it.',
  ),
})

export type ExecuteQueryOutput = typeof ExecuteQueryOutputSchema.infer

export const QuerySchema = type({
  _id: type('string').describe('The ID of the query.'),
  'datasourceId?': type('string').describe('The ID of the datasource the query belongs to.'),
  'parameters?': type('string[]').describe(
    'The bindings which are required to perform this query.',
  ),
  'fields?': type({}).describe(
    'The fields that are used to perform this query, e.g. the sql statement',
  ),
  'queryVerb?': type("'create' | 'read' | 'update' | 'delete'").describe(
    'The verb that describes this query.',
  ),
  name: type('string').describe('The name of the query.'),
  schema: type({}).describe('The schema of the data returned when the query is executed.'),
  'transformer?': type('string').describe(
    'The JavaScript transformer function, applied after the query responds with data.',
  ),
  'readable?': type('boolean').describe('Whether the query has readable data.'),
})

export type Query = typeof QuerySchema.infer

export const QuerySearchSchema = type({
  data: type(
    type({
      _id: type('string').describe('The ID of the query.'),
      'datasourceId?': type('string').describe('The ID of the datasource the query belongs to.'),
      'parameters?': type('string[]').describe(
        'The bindings which are required to perform this query.',
      ),
      'fields?': type({}).describe(
        'The fields that are used to perform this query, e.g. the sql statement',
      ),
      'queryVerb?': type("'create' | 'read' | 'update' | 'delete'").describe(
        'The verb that describes this query.',
      ),
      name: type('string').describe('The name of the query.'),
      schema: type({}).describe('The schema of the data returned when the query is executed.'),
      'transformer?': type('string').describe(
        'The JavaScript transformer function, applied after the query responds with data.',
      ),
      'readable?': type('boolean').describe('Whether the query has readable data.'),
    }),
  ).array(),
})

export type QuerySearch = typeof QuerySearchSchema.infer

export const UserSchema = type({
  email: type('string').describe('The email address of the user, this must be unique.'),
  'password?': type('string').describe(
    'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
  ),
  'status?': type("'active'").describe('The status of the user, if they are active.'),
  'firstName?': type('string').describe('The first name of the user'),
  'lastName?': type('string').describe('The last name of the user'),
  'forceResetPassword?': type('boolean').describe(
    'If set to true forces the user to reset their password on first login.',
  ),
  'builder?': type({
    'global?': type('boolean').describe(
      'If set to true the user will be able to build any app in the system.',
    ),
  }).describe(
    'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
  ),
  'admin?': type({
    'global?': type('boolean').describe(
      'If set to true the user will be able to administrate the system.',
    ),
  }).describe(
    'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
  ),
  'roles?': type({
    '[string]': type('string').describe(
      'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
    ),
  }).describe(
    'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
  ),
  'userGroups?': type(type('string').and(/^gr_/))
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
    ),
})

export type User = typeof UserSchema.infer

export const UserOutputSchema = type({
  data: type({
    email: type('string').describe('The email address of the user, this must be unique.'),
    'password?': type('string').describe(
      'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
    ),
    'status?': type("'active'").describe('The status of the user, if they are active.'),
    'firstName?': type('string').describe('The first name of the user'),
    'lastName?': type('string').describe('The last name of the user'),
    'forceResetPassword?': type('boolean').describe(
      'If set to true forces the user to reset their password on first login.',
    ),
    'builder?': type({
      'global?': type('boolean').describe(
        'If set to true the user will be able to build any app in the system.',
      ),
    }).describe(
      'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
    ),
    'admin?': type({
      'global?': type('boolean').describe(
        'If set to true the user will be able to administrate the system.',
      ),
    }).describe(
      'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
    ),
    'roles?': type({
      '[string]': type('string').describe(
        'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
      ),
    }).describe(
      'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
    ),
    'userGroups?': type(type('string').and(/^gr_/))
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
      .describe('The IDs of the groups the user belongs to.'),
    _id: type('string').describe('The ID of the user.'),
  }),
})

export type UserOutput = typeof UserOutputSchema.infer

export const UserSearchSchema = type({
  data: type(
    type({
      email: type('string').describe('The email address of the user, this must be unique.'),
      'password?': type('string').describe(
        'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
      ),
      'status?': type("'active'").describe('The status of the user, if they are active.'),
      'firstName?': type('string').describe('The first name of the user'),
      'lastName?': type('string').describe('The last name of the user'),
      'forceResetPassword?': type('boolean').describe(
        'If set to true forces the user to reset their password on first login.',
      ),
      'builder?': type({
        'global?': type('boolean').describe(
          'If set to true the user will be able to build any app in the system.',
        ),
      }).describe(
        'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
      ),
      'admin?': type({
        'global?': type('boolean').describe(
          'If set to true the user will be able to administrate the system.',
        ),
      }).describe(
        'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
      ),
      'roles?': type({
        '[string]': type('string').describe(
          'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
        ),
      }).describe(
        'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
      ),
      'userGroups?': type(type('string').and(/^gr_/))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The IDs of the groups the user belongs to.'),
      _id: type('string').describe('The ID of the user.'),
    }),
  ).array(),
})

export type UserSearch = typeof UserSearchSchema.infer

export const RowSearchSchema = type({
  query: type({
    'allOr?': type('boolean').describe(
      'Specifies that a row should be returned if it satisfies any of the specified options, rather than requiring it to fulfill all the search parameters. This defaults to false, meaning AND logic will be used.',
    ),
    'string?': type({
      '[string]': type('string').describe('The value to search for in the column.'),
    }).describe(
      'A map of field name to the string to search for, this will look for rows that have a value starting with the string value.',
    ),
    'fuzzy?': type({}).describe(
      "Searches for a sub-string within a string column, e.g. searching for 'dib' will match 'Budibase'.",
    ),
    'range?': type({}).describe(
      'Searches within a range, the format of this must be in the format of an object with a "low" and "high" property.',
    ),
    'equal?': type({}).describe(
      'Searches for rows that have a column value that is exactly the value set.',
    ),
    'notEqual?': type({}).describe(
      'Searches for any row which does not contain the specified column value.',
    ),
    'empty?': type({}).describe(
      'Searches for rows which do not contain the specified column. The object should simply contain keys of the column names, these can map to any value.',
    ),
    'notEmpty?': type({}).describe('Searches for rows which have the specified column.'),
    'oneOf?': type({}).describe(
      'Searches for rows which have a column value that is any of the specified values. The format of this must be columnName -> [value1, value2].',
    ),
    'contains?': type({}).describe(
      'Searches for a value, or set of values in array column types (such as a multi-select). If an array of search options is provided then it must match all.',
    ),
    'notContains?': type({}).describe(
      'The logical inverse of contains. Only works on array column types. If an array of values is passed, the row must not match any of them to be returned in the response.',
    ),
    'containsAny?': type({}).describe(
      'As with the contains search, only works on array column types and searches for any of the provided values when given an array.',
    ),
  }),
  'paginate?': type('boolean').describe('Enables pagination, by default this is disabled.'),
  'bookmark?': type('string | number.integer').describe(
    'If retrieving another page, the bookmark from the previous request must be supplied.',
  ),
  'limit?': type('number.integer').describe(
    'The maximum number of rows to return, useful when paginating, for internal tables this will be limited to 1000, for SQL tables it will be 5000.',
  ),
  'sort?': type({
    'order?': type("'ascending' | 'descending'").describe(
      'The order of the sort, by default this is ascending.',
    ),
    'column?': type('string').describe('The name of the column by which the rows will be sorted.'),
    'type?': type("'string' | 'number'").describe(
      'Defines whether the column should be treated as a string or as numbers when sorting.',
    ),
  }).describe('A set of parameters describing the sort behaviour of the search.'),
})

export type RowSearch = typeof RowSearchSchema.infer

export const NameSearchSchema = type({
  name: type('string').describe(
    'The name to be used when searching - this will be used in a case insensitive starts with match.',
  ),
})

export type NameSearch = typeof NameSearchSchema.infer

export const RolesAssignSchema = type({
  'appBuilder?': type({
    appId: type('string').describe(
      'The app that the users should have app builder privileges granted for.',
    ),
  }).describe('Allow setting users to builders per app.'),
  'builder?': type('boolean').describe(
    'Add/remove global builder permissions from the list of users.',
  ),
  'admin?': type('boolean').describe('Add/remove global admin permissions from the list of users.'),
  'role?': type({
    roleId: type('string').describe('The role ID, such as BASIC, ADMIN or a custom role ID.'),
    appId: type('string').describe('The app that the role relates to.'),
  }).describe('Add/remove a per-app role, such as BASIC, ADMIN etc.'),
  userIds: type('string[]').describe(
    'The user IDs to be updated to add/remove the specified roles.',
  ),
})

export type RolesAssign = typeof RolesAssignSchema.infer

export const RolesUnAssignSchema = type({
  'appBuilder?': type({
    appId: type('string').describe(
      'The app that the users should have app builder privileges granted for.',
    ),
  }).describe('Allow setting users to builders per app.'),
  'builder?': type('boolean').describe(
    'Add/remove global builder permissions from the list of users.',
  ),
  'admin?': type('boolean').describe('Add/remove global admin permissions from the list of users.'),
  'role?': type({
    roleId: type('string').describe('The role ID, such as BASIC, ADMIN or a custom role ID.'),
    appId: type('string').describe('The app that the role relates to.'),
  }).describe('Add/remove a per-app role, such as BASIC, ADMIN etc.'),
  userIds: type('string[]').describe(
    'The user IDs to be updated to add/remove the specified roles.',
  ),
})

export type RolesUnAssign = typeof RolesUnAssignSchema.infer

export const RolesOutputSchema = type({
  data: type({ userIds: type('string[]').describe("The updated users' IDs") }),
})

export type RolesOutput = typeof RolesOutputSchema.infer

export const ViewSchema = type({
  name: type('string').describe('The name of the view.'),
  tableId: type('string').describe('The ID of the table this view is based on.'),
  'type?': type("'calculation'").describe(
    'The type of view - standard (empty value) or calculation.',
  ),
  'primaryDisplay?': type('string').describe(
    'A column used to display rows from this view - usually used when rendered in tables.',
  ),
  'query?': type({
    'logicalOperator?': type("'all' | 'any'").describe(
      'When using groups this defines whether all of the filters must match, or only one of them.',
    ),
    'onEmptyFilter?': type("'all' | 'none'").describe(
      'If no filters match, should the view return all rows, or no rows.',
    ),
    'groups?': type(
      type({
        'logicalOperator?': type("'all' | 'any'").describe(
          'When using groups this defines whether all of the filters must match, or only one of them.',
        ),
        'filters?': type(
          type({
            'operator?': type(
              "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
            ).describe('The type of search operation which is being performed.'),
            'field?': type('string').describe('The field in the view to perform the search on.'),
            'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
              .or('unknown[]')
              .describe('The value to search for - the type will depend on the operator in use.'),
          }),
        )
          .array()
          .describe('A list of filters to apply'),
        'groups?': type(
          type({
            'logicalOperator?': type("'all' | 'any'").describe(
              'When using groups this defines whether all of the filters must match, or only one of them.',
            ),
            'filters?': type(
              type({
                'operator?': type(
                  "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                ).describe('The type of search operation which is being performed.'),
                'field?': type('string').describe(
                  'The field in the view to perform the search on.',
                ),
                'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                  .or('unknown[]')
                  .describe(
                    'The value to search for - the type will depend on the operator in use.',
                  ),
              }),
            )
              .array()
              .describe('A list of filters to apply'),
          }),
        )
          .array()
          .describe('A grouping of filters to be applied.'),
      }),
    )
      .array()
      .describe('A grouping of filters to be applied.'),
  }).describe('Search parameters for view'),
  'sort?': type(
    type({
      field: type('string').describe('The field from the table/view schema to sort on.'),
      'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
      'type?': type("'string' | 'number'").describe(
        'The type of sort to perform (by number, or by alphabetically).',
      ),
    }),
  ).or(
    type(
      type({
        field: type('string').describe('The field from the table/view schema to sort on.'),
        'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
        'type?': type("'string' | 'number'").describe(
          'The type of sort to perform (by number, or by alphabetically).',
        ),
      }),
    ).array(),
  ),
  schema: type({
    '[string]': type(
      type({
        'visible?': type('boolean').describe(
          'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
        ),
        'readonly?': type('boolean').describe(
          "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
        ),
        'order?': type('number.integer').describe(
          'A number defining where the column shows up in tables, lowest being first.',
        ),
        'width?': type('number.integer').describe(
          'A width for the column, defined in pixels - this affects rendering in tables.',
        ),
        'column?': type(type({ 'readonly?': 'boolean' }))
          .array()
          .describe('If this is a relationship column, we can set the columns we wish to include'),
      }),
    ).or(
      type({
        'calculationType?': type("'sum' | 'avg' | 'count' | 'min' | 'max'").describe(
          'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
        ),
        'field?': type('string').describe(
          'The field from the table to perform the calculation on.',
        ),
        'distinct?': type('boolean').describe(
          'Can be used in tandem with the count calculation type, to count unique entries.',
        ),
      }),
    ),
  }),
}).describe('The view to be created/updated.')

export type View = typeof ViewSchema.infer

export const ViewOutputSchema = type({
  data: type({
    name: type('string').describe('The name of the view.'),
    tableId: type('string').describe('The ID of the table this view is based on.'),
    'type?': type("'calculation'").describe(
      'The type of view - standard (empty value) or calculation.',
    ),
    'primaryDisplay?': type('string').describe(
      'A column used to display rows from this view - usually used when rendered in tables.',
    ),
    'query?': type({
      'logicalOperator?': type("'all' | 'any'").describe(
        'When using groups this defines whether all of the filters must match, or only one of them.',
      ),
      'onEmptyFilter?': type("'all' | 'none'").describe(
        'If no filters match, should the view return all rows, or no rows.',
      ),
      'groups?': type(
        type({
          'logicalOperator?': type("'all' | 'any'").describe(
            'When using groups this defines whether all of the filters must match, or only one of them.',
          ),
          'filters?': type(
            type({
              'operator?': type(
                "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
              ).describe('The type of search operation which is being performed.'),
              'field?': type('string').describe('The field in the view to perform the search on.'),
              'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                .or('unknown[]')
                .describe('The value to search for - the type will depend on the operator in use.'),
            }),
          )
            .array()
            .describe('A list of filters to apply'),
          'groups?': type(
            type({
              'logicalOperator?': type("'all' | 'any'").describe(
                'When using groups this defines whether all of the filters must match, or only one of them.',
              ),
              'filters?': type(
                type({
                  'operator?': type(
                    "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                  ).describe('The type of search operation which is being performed.'),
                  'field?': type('string').describe(
                    'The field in the view to perform the search on.',
                  ),
                  'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                    .or('unknown[]')
                    .describe(
                      'The value to search for - the type will depend on the operator in use.',
                    ),
                }),
              )
                .array()
                .describe('A list of filters to apply'),
            }),
          )
            .array()
            .describe('A grouping of filters to be applied.'),
        }),
      )
        .array()
        .describe('A grouping of filters to be applied.'),
    }).describe('Search parameters for view'),
    'sort?': type(
      type({
        field: type('string').describe('The field from the table/view schema to sort on.'),
        'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
        'type?': type("'string' | 'number'").describe(
          'The type of sort to perform (by number, or by alphabetically).',
        ),
      }),
    ).or(
      type(
        type({
          field: type('string').describe('The field from the table/view schema to sort on.'),
          'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
          'type?': type("'string' | 'number'").describe(
            'The type of sort to perform (by number, or by alphabetically).',
          ),
        }),
      ).array(),
    ),
    schema: type({
      '[string]': type(
        type({
          'visible?': type('boolean').describe(
            'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
          ),
          'readonly?': type('boolean').describe(
            "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
          ),
          'order?': type('number.integer').describe(
            'A number defining where the column shows up in tables, lowest being first.',
          ),
          'width?': type('number.integer').describe(
            'A width for the column, defined in pixels - this affects rendering in tables.',
          ),
          'column?': type(type({ 'readonly?': 'boolean' }))
            .array()
            .describe(
              'If this is a relationship column, we can set the columns we wish to include',
            ),
        }),
      ).or(
        type({
          'calculationType?': type("'sum' | 'avg' | 'count' | 'min' | 'max'").describe(
            'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
          ),
          'field?': type('string').describe(
            'The field from the table to perform the calculation on.',
          ),
          'distinct?': type('boolean').describe(
            'Can be used in tandem with the count calculation type, to count unique entries.',
          ),
        }),
      ),
    }),
    id: type('string').describe('The ID of the view.'),
  }).describe('The view to be created/updated.'),
})

export type ViewOutput = typeof ViewOutputSchema.infer

export const ViewSearchSchema = type({
  data: type(
    type({
      name: type('string').describe('The name of the view.'),
      tableId: type('string').describe('The ID of the table this view is based on.'),
      'type?': type("'calculation'").describe(
        'The type of view - standard (empty value) or calculation.',
      ),
      'primaryDisplay?': type('string').describe(
        'A column used to display rows from this view - usually used when rendered in tables.',
      ),
      'query?': type({
        'logicalOperator?': type("'all' | 'any'").describe(
          'When using groups this defines whether all of the filters must match, or only one of them.',
        ),
        'onEmptyFilter?': type("'all' | 'none'").describe(
          'If no filters match, should the view return all rows, or no rows.',
        ),
        'groups?': type(
          type({
            'logicalOperator?': type("'all' | 'any'").describe(
              'When using groups this defines whether all of the filters must match, or only one of them.',
            ),
            'filters?': type(
              type({
                'operator?': type(
                  "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                ).describe('The type of search operation which is being performed.'),
                'field?': type('string').describe(
                  'The field in the view to perform the search on.',
                ),
                'value?': type(type(type(type('string').or('number')).or('boolean')).or(type({})))
                  .or('unknown[]')
                  .describe(
                    'The value to search for - the type will depend on the operator in use.',
                  ),
              }),
            )
              .array()
              .describe('A list of filters to apply'),
            'groups?': type(
              type({
                'logicalOperator?': type("'all' | 'any'").describe(
                  'When using groups this defines whether all of the filters must match, or only one of them.',
                ),
                'filters?': type(
                  type({
                    'operator?': type(
                      "'equal' | 'notEqual' | 'empty' | 'notEmpty' | 'fuzzy' | 'string' | 'contains' | 'notContains' | 'containsAny' | 'oneOf' | 'notOneOf' | 'range'",
                    ).describe('The type of search operation which is being performed.'),
                    'field?': type('string').describe(
                      'The field in the view to perform the search on.',
                    ),
                    'value?': type(
                      type(type(type('string').or('number')).or('boolean')).or(type({})),
                    )
                      .or('unknown[]')
                      .describe(
                        'The value to search for - the type will depend on the operator in use.',
                      ),
                  }),
                )
                  .array()
                  .describe('A list of filters to apply'),
              }),
            )
              .array()
              .describe('A grouping of filters to be applied.'),
          }),
        )
          .array()
          .describe('A grouping of filters to be applied.'),
      }).describe('Search parameters for view'),
      'sort?': type(
        type({
          field: type('string').describe('The field from the table/view schema to sort on.'),
          'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
          'type?': type("'string' | 'number'").describe(
            'The type of sort to perform (by number, or by alphabetically).',
          ),
        }),
      ).or(
        type(
          type({
            field: type('string').describe('The field from the table/view schema to sort on.'),
            'order?': type("'ascending' | 'descending'").describe('The order in which to sort.'),
            'type?': type("'string' | 'number'").describe(
              'The type of sort to perform (by number, or by alphabetically).',
            ),
          }),
        ).array(),
      ),
      schema: type({
        '[string]': type(
          type({
            'visible?': type('boolean').describe(
              'Defines whether the column is visible or not - rows retrieved/updated through this view will not be able to access it.',
            ),
            'readonly?': type('boolean').describe(
              "When used in combination with 'visible: true' the column will be visible in row responses but cannot be updated.",
            ),
            'order?': type('number.integer').describe(
              'A number defining where the column shows up in tables, lowest being first.',
            ),
            'width?': type('number.integer').describe(
              'A width for the column, defined in pixels - this affects rendering in tables.',
            ),
            'column?': type(type({ 'readonly?': 'boolean' }))
              .array()
              .describe(
                'If this is a relationship column, we can set the columns we wish to include',
              ),
          }),
        ).or(
          type({
            'calculationType?': type("'sum' | 'avg' | 'count' | 'min' | 'max'").describe(
              'This column should be built from a calculation, specifying a type and field. It is important to note when a calculation is configured all non-calculation columns will be used for grouping.',
            ),
            'field?': type('string').describe(
              'The field from the table to perform the calculation on.',
            ),
            'distinct?': type('boolean').describe(
              'Can be used in tandem with the count calculation type, to count unique entries.',
            ),
          }),
        ),
      }),
      id: type('string').describe('The ID of the view.'),
    }).describe('The view to be created/updated.'),
  ).array(),
})

export type ViewSearch = typeof ViewSearchSchema.infer

export const UserGroupListSchema = type({
  data: type(
    type({
      _id: type('string').describe("The group ID to use in a user's userGroups array."),
      name: type('string').describe("The group's name."),
      isDefault: type('boolean').describe(
        'Whether new users are automatically assigned to this group.',
      ),
      managedByScim: type('boolean').describe(
        'Whether the group is managed by SCIM. Memberships in these groups cannot be changed through the public user API.',
      ),
    }),
  ).array(),
})

export type UserGroupList = typeof UserGroupListSchema.infer

export const AppIdParamsSchema = type('string')
export const AppIdUrlParamsSchema = type('string')
export const QueryIdParamsSchema = type('string')
export const RowIdParamsSchema = type('string')
export const TableIdParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const ViewIdParamsSchema = type('string')
export const WorkspaceIdParamsSchema = type('string')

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
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': ApplicationSchema['~standard'] },
  response: { '~standard': ApplicationOutputSchema['~standard'] },
})

export const getApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': ApplicationOutputSchema['~standard'] },
})

export const putApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: { '~standard': ApplicationSchema['~standard'] },
  response: { '~standard': ApplicationOutputSchema['~standard'] },
})

export const deleteApplicationsAppIdHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': ApplicationOutputSchema['~standard'] },
})

export const postApplicationsAppIdUnpublishHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
})

export const postApplicationsAppIdPublishHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  response: { '~standard': DeploymentOutputSchema['~standard'] },
})

export const postApplicationsAppIdImportHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'encryptedPassword?': type('string').describe('Password for the export if it is encrypted.'),
      appExport: type('File').describe('The app export to import.'),
    })['~standard'],
  },
})

export const postApplicationsAppIdExportHandler = defineHandler({
  param: { '~standard': type({ appId: 'string' })['~standard'] },
  json: { '~standard': AppExportSchema['~standard'] },
})

export const postApplicationsSearchHandler = defineHandler({
  json: { '~standard': NameSearchSchema['~standard'] },
  response: { '~standard': ApplicationSearchSchema['~standard'] },
})

export const getMetricsHandler = defineHandler({})

export const postQueriesQueryIdHandler = defineHandler({
  param: { '~standard': type({ queryId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': ExecuteQuerySchema['~standard'] },
  response: { '~standard': ExecuteQueryOutputSchema['~standard'] },
})

export const postQueriesSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': NameSearchSchema['~standard'] },
  response: { '~standard': QuerySearchSchema['~standard'] },
})

export const postRolesAssignHandler = defineHandler({
  json: { '~standard': RolesAssignSchema['~standard'] },
  response: { '~standard': RolesOutputSchema['~standard'] },
})

export const postRolesUnassignHandler = defineHandler({
  json: { '~standard': RolesUnAssignSchema['~standard'] },
  response: { '~standard': RolesOutputSchema['~standard'] },
})

export const postTablesTableIdRowsHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': RowSchema['~standard'] },
  response: { '~standard': RowOutputSchema['~standard'] },
})

export const getTablesTableIdRowsRowIdHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string', rowId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  response: { '~standard': RowOutputSchema['~standard'] },
})

export const putTablesTableIdRowsRowIdHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string', rowId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': RowSchema['~standard'] },
  response: { '~standard': RowOutputSchema['~standard'] },
})

export const deleteTablesTableIdRowsRowIdHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string', rowId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  response: { '~standard': RowOutputSchema['~standard'] },
})

export const postTablesTableIdRowsSearchHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': RowSearchSchema['~standard'] },
  response: { '~standard': SearchOutputSchema['~standard'] },
})

export const postTablesHandler = defineHandler({
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': TableSchema['~standard'] },
  response: { '~standard': TableOutputSchema['~standard'] },
})

export const getTablesTableIdHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  response: { '~standard': TableOutputSchema['~standard'] },
})

export const putTablesTableIdHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': TableSchema['~standard'] },
  response: { '~standard': TableOutputSchema['~standard'] },
})

export const deleteTablesTableIdHandler = defineHandler({
  param: { '~standard': type({ tableId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  response: { '~standard': TableOutputSchema['~standard'] },
})

export const postTablesSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': NameSearchSchema['~standard'] },
  response: { '~standard': TableSearchSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserOutputSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserOutputSchema['~standard'] },
})

export const putUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserOutputSchema['~standard'] },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  response: { '~standard': UserOutputSchema['~standard'] },
})

export const postUsersSearchHandler = defineHandler({
  json: { '~standard': NameSearchSchema['~standard'] },
  response: { '~standard': UserSearchSchema['~standard'] },
})

export const postViewsHandler = defineHandler({
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': ViewSchema['~standard'] },
  response: { '~standard': ViewOutputSchema['~standard'] },
})

export const getViewsViewIdHandler = defineHandler({
  param: { '~standard': type({ viewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  response: { '~standard': ViewOutputSchema['~standard'] },
})

export const putViewsViewIdHandler = defineHandler({
  param: { '~standard': type({ viewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': ViewSchema['~standard'] },
  response: { '~standard': ViewOutputSchema['~standard'] },
})

export const deleteViewsViewIdHandler = defineHandler({
  param: { '~standard': type({ viewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  response: { '~standard': ViewOutputSchema['~standard'] },
})

export const postViewsSearchHandler = defineHandler({
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': NameSearchSchema['~standard'] },
  response: { '~standard': ViewSearchSchema['~standard'] },
})

export const postViewsViewIdRowsSearchHandler = defineHandler({
  param: { '~standard': type({ viewId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-budibase-app-id': 'string' })['~standard'] },
  json: { '~standard': RowSearchSchema['~standard'] },
  response: { '~standard': SearchOutputSchema['~standard'] },
})

export const postWorkspacesHandler = defineHandler({
  json: { '~standard': WorkspaceSchema['~standard'] },
  response: { '~standard': WorkspaceOutputSchema['~standard'] },
})

export const getWorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': WorkspaceOutputSchema['~standard'] },
})

export const putWorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  json: { '~standard': WorkspaceSchema['~standard'] },
  response: { '~standard': WorkspaceOutputSchema['~standard'] },
})

export const deleteWorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': WorkspaceOutputSchema['~standard'] },
})

export const postWorkspacesWorkspaceIdPublishHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': DeploymentOutputSchema['~standard'] },
})

export const postWorkspacesWorkspaceIdUnpublishHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
})

export const postWorkspacesWorkspaceIdImportHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'encryptedPassword?': type('string').describe('Password for the file if it is encrypted.'),
      file: type('File').describe('The export to import.'),
    })['~standard'],
  },
})

export const postWorkspacesWorkspaceIdExportHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  json: { '~standard': WorkspaceExportSchema['~standard'] },
})

export const getWorkspacesWorkspaceIdGroupsHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string' })['~standard'] },
  response: { '~standard': UserGroupListSchema['~standard'] },
})

export const postWorkspacesSearchHandler = defineHandler({
  json: { '~standard': NameSearchSchema['~standard'] },
  response: { '~standard': WorkspaceSearchSchema['~standard'] },
})
