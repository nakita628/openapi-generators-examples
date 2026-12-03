import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const RowSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the row was created.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the row was last updated.' }),
  ),
  values: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
    }),
  ),
}).annotate({ description: 'A single row in a table.' })

export type Row = Schema.Schema.Type<typeof RowSchema>

export const CreateRowRequestSchema = Schema.Struct({
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The parent table where this row will be created. Format: tables/{table}',
    }),
  ),
  row: Schema.optionalKey(RowSchema.annotate({ description: 'Required. The row to create.' })),
  view: Schema.optionalKey(
    Schema.Literals(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).annotate({
      description:
        'Optional. Column key to use for values in the row. Defaults to user entered name.',
    }),
  ),
}).annotate({ description: 'Request message for TablesService.CreateRow.' })

export type CreateRowRequest = Schema.Schema.Type<typeof CreateRowRequestSchema>

export const BatchCreateRowsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(CreateRowRequestSchema).annotate({
      description:
        'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
    }),
  ),
}).annotate({ description: 'Request message for TablesService.BatchCreateRows.' })

export type BatchCreateRowsRequest = Schema.Schema.Type<typeof BatchCreateRowsRequestSchema>

export const BatchCreateRowsResponseSchema = Schema.Struct({
  rows: Schema.optionalKey(Schema.Array(RowSchema).annotate({ description: 'The created rows.' })),
}).annotate({ description: 'Response message for TablesService.BatchCreateRows.' })

export type BatchCreateRowsResponse = Schema.Schema.Type<typeof BatchCreateRowsResponseSchema>

export const BatchDeleteRowsRequestSchema = Schema.Struct({
  names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
    }),
  ),
}).annotate({ description: 'Request message for TablesService.BatchDeleteRows' })

export type BatchDeleteRowsRequest = Schema.Schema.Type<typeof BatchDeleteRowsRequestSchema>

export const UpdateRowRequestSchema = Schema.Struct({
  row: Schema.optionalKey(RowSchema.annotate({ description: 'Required. The row to update.' })),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({ description: 'The list of fields to update.' }),
  ),
  view: Schema.optionalKey(
    Schema.Literals(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).annotate({
      description:
        'Optional. Column key to use for values in the row. Defaults to user entered name.',
    }),
  ),
}).annotate({ description: 'Request message for TablesService.UpdateRow.' })

export type UpdateRowRequest = Schema.Schema.Type<typeof UpdateRowRequestSchema>

export const BatchUpdateRowsRequestSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Array(UpdateRowRequestSchema).annotate({
      description:
        'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
    }),
  ),
}).annotate({ description: 'Request message for TablesService.BatchUpdateRows.' })

export type BatchUpdateRowsRequest = Schema.Schema.Type<typeof BatchUpdateRowsRequestSchema>

export const BatchUpdateRowsResponseSchema = Schema.Struct({
  rows: Schema.optionalKey(Schema.Array(RowSchema).annotate({ description: 'The updated rows.' })),
}).annotate({ description: 'Response message for TablesService.BatchUpdateRows.' })

export type BatchUpdateRowsResponse = Schema.Schema.Type<typeof BatchUpdateRowsResponseSchema>

export const DateDetailsSchema = Schema.Struct({
  hasTime: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the date column includes time.' }),
  ),
}).annotate({ description: 'Details about a date column.' })

export type DateDetails = Schema.Schema.Type<typeof DateDetailsSchema>

export const LabeledItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal id associated with the item.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display string as entered by user.' }),
  ),
}).annotate({ description: 'A single item in a labeled column.' })

export type LabeledItem = Schema.Schema.Type<typeof LabeledItemSchema>

export const LookupDetailsSchema = Schema.Struct({
  relationshipColumn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the relationship column associated with the lookup.',
    }),
  ),
  relationshipColumnId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the relationship column.' }),
  ),
}).annotate({
  description: 'Details about a lookup column whose value comes from the associated relationship.',
})

export type LookupDetails = Schema.Schema.Type<typeof LookupDetailsSchema>

export const RelationshipDetailsSchema = Schema.Struct({
  linkedTable: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the table this relationship is linked to.',
    }),
  ),
}).annotate({ description: 'Details about a relationship column.' })

export type RelationshipDetails = Schema.Schema.Type<typeof RelationshipDetailsSchema>

export const ColumnDescriptionSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Data type of the column Supported types are auto_id, boolean, boolean_list, creator, create_timestamp, date, dropdown, location, integer, integer_list, number, number_list, person, person_list, tags, check_list, text, text_list, update_timestamp, updater, relationship, file_attachment_list. These types directly map to the column types supported on Tables website.',
    }),
  ),
  dateDetails: Schema.optionalKey(
    DateDetailsSchema.annotate({
      description: 'Optional. Additional details about a date column.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Internal id for a column.' })),
  labels: Schema.optionalKey(
    Schema.Array(LabeledItemSchema).annotate({
      description:
        'Optional. Range of labeled values for the column. Some columns like tags and drop-downs limit the values to a set of possible values. We return the range of values in such cases to help clients implement better user data validation.',
    }),
  ),
  lookupDetails: Schema.optionalKey(
    LookupDetailsSchema.annotate({
      description:
        'Optional. Indicates that this is a lookup column whose value is derived from the relationship column specified in the details. Lookup columns can not be updated directly. To change the value you must update the associated relationship column.',
    }),
  ),
  multipleValuesDisallowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether or not multiple values are allowed for array types where such a restriction is possible.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'column name' })),
  readonly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Indicates that values for the column cannot be set by the user.',
    }),
  ),
  relationshipDetails: Schema.optionalKey(
    RelationshipDetailsSchema.annotate({
      description:
        'Optional. Additional details about a relationship column. Specified when data_type is relationship.',
    }),
  ),
}).annotate({ description: 'Details on a column in the table.' })

export type ColumnDescription = Schema.Schema.Type<typeof ColumnDescriptionSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ListRowsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(RowSchema).annotate({ description: 'The rows from the specified table.' }),
  ),
}).annotate({ description: 'Response message for TablesService.ListRows.' })

export type ListRowsResponse = Schema.Schema.Type<typeof ListRowsResponseSchema>

export const SavedViewSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal id associated with the saved view.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of the saved view.' }),
  ),
}).annotate({ description: 'A saved view of a table. NextId: 3' })

export type SavedView = Schema.Schema.Type<typeof SavedViewSchema>

export const TableSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(ColumnDescriptionSchema).annotate({
      description: 'List of columns in this table. Order of columns matches the display order.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the table was created.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable title of the table.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource name of the table. Table names have the form `tables/{table}`.',
    }),
  ),
  savedViews: Schema.optionalKey(
    Schema.Array(SavedViewSchema).annotate({ description: 'Saved views for this table.' }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time zone of the table. IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time when the table was last updated excluding updates to individual rows',
    }),
  ),
}).annotate({ description: 'A single table. NextId: 8' })

export type Table = Schema.Schema.Type<typeof TableSchema>

export const ListTablesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(TableSchema).annotate({ description: 'The list of tables.' }),
  ),
}).annotate({ description: 'Response message for TablesService.ListTables.' })

export type ListTablesResponse = Schema.Schema.Type<typeof ListTablesResponseSchema>

export const WorkspaceSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the workspace was created.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable title of the workspace.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the workspace. Workspace names have the form `workspaces/{workspace}`.',
    }),
  ),
  tables: Schema.optionalKey(
    Schema.Array(TableSchema).annotate({ description: 'The list of tables in the workspace.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time when the workspace was last updated.' }),
  ),
}).annotate({ description: 'A single workspace.' })

export type Workspace = Schema.Schema.Type<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
    }),
  ),
  workspaces: Schema.optionalKey(
    Schema.Array(WorkspaceSchema).annotate({ description: 'The list of workspaces.' }),
  ),
}).annotate({ description: 'Response message for TablesService.ListWorkspaces.' })

export type ListWorkspacesResponse = Schema.Schema.Type<typeof ListWorkspacesResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/spreadsheets.readonly':
          'See all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/tables':
          'See, edit, create, and delete your tables in Tables by Area 120',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/drive':
          'See, edit, create, and delete all of your Google Drive files',
        'https://www.googleapis.com/auth/drive.file':
          'See, edit, create, and delete only the specific Google Drive files you use with this app',
        'https://www.googleapis.com/auth/drive.readonly':
          'See and download all your Google Drive files',
        'https://www.googleapis.com/auth/spreadsheets':
          'See, edit, create, and delete all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/spreadsheets.readonly':
          'See all your Google Sheets spreadsheets',
        'https://www.googleapis.com/auth/tables':
          'See, edit, create, and delete your tables in Tables by Area 120',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1alpha1TablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTablesResponseSchema),
})

export const getV1alpha1WorkspacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkspacesResponseSchema),
})

export const getV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkspaceSchema),
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1alpha1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(RowSchema),
  response: Schema.toStandardSchemaV1(RowSchema),
})

export const getV1alpha1ParentRowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRowsResponseSchema),
})

export const postV1alpha1ParentRowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(RowSchema),
  response: Schema.toStandardSchemaV1(RowSchema),
})

export const postV1alpha1ParentRowsBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchCreateRowsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchCreateRowsResponseSchema),
})

export const postV1alpha1ParentRowsBatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchDeleteRowsRequestSchema),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1alpha1ParentRowsBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BatchUpdateRowsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchUpdateRowsResponseSchema),
})
