import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RowSchema = type({
  'createTime?': type('string').describe('Time when the row was created.'),
  'name?': type('string').describe(
    'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
  ),
  'updateTime?': type('string').describe('Time when the row was last updated.'),
  'values?': type({ '[string]': 'unknown' }).describe(
    'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
  ),
})
  .describe('A single row in a table.')
  .configure({ ref: 'Row' })

export type Row = typeof RowSchema.infer

export const CreateRowRequestSchema = type({
  'parent?': type('string').describe(
    'Required. The parent table where this row will be created. Format: tables/{table}',
  ),
  'row?': RowSchema.describe('Required. The row to create.'),
  'view?': type("'VIEW_UNSPECIFIED' | 'COLUMN_ID_VIEW'").describe(
    'Optional. Column key to use for values in the row. Defaults to user entered name.',
  ),
})
  .describe('Request message for TablesService.CreateRow.')
  .configure({ ref: 'CreateRowRequest' })

export type CreateRowRequest = typeof CreateRowRequestSchema.infer

export const BatchCreateRowsRequestSchema = type({
  'requests?': type(CreateRowRequestSchema)
    .array()
    .describe(
      'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
    ),
})
  .describe('Request message for TablesService.BatchCreateRows.')
  .configure({ ref: 'BatchCreateRowsRequest' })

export type BatchCreateRowsRequest = typeof BatchCreateRowsRequestSchema.infer

export const BatchCreateRowsResponseSchema = type({
  'rows?': type(RowSchema).array().describe('The created rows.'),
})
  .describe('Response message for TablesService.BatchCreateRows.')
  .configure({ ref: 'BatchCreateRowsResponse' })

export type BatchCreateRowsResponse = typeof BatchCreateRowsResponseSchema.infer

export const BatchDeleteRowsRequestSchema = type({
  'names?': type('string[]').describe(
    'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
  ),
})
  .describe('Request message for TablesService.BatchDeleteRows')
  .configure({ ref: 'BatchDeleteRowsRequest' })

export type BatchDeleteRowsRequest = typeof BatchDeleteRowsRequestSchema.infer

export const UpdateRowRequestSchema = type({
  'row?': RowSchema.describe('Required. The row to update.'),
  'updateMask?': type('string').describe('The list of fields to update.'),
  'view?': type("'VIEW_UNSPECIFIED' | 'COLUMN_ID_VIEW'").describe(
    'Optional. Column key to use for values in the row. Defaults to user entered name.',
  ),
})
  .describe('Request message for TablesService.UpdateRow.')
  .configure({ ref: 'UpdateRowRequest' })

export type UpdateRowRequest = typeof UpdateRowRequestSchema.infer

export const BatchUpdateRowsRequestSchema = type({
  'requests?': type(UpdateRowRequestSchema)
    .array()
    .describe(
      'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
    ),
})
  .describe('Request message for TablesService.BatchUpdateRows.')
  .configure({ ref: 'BatchUpdateRowsRequest' })

export type BatchUpdateRowsRequest = typeof BatchUpdateRowsRequestSchema.infer

export const BatchUpdateRowsResponseSchema = type({
  'rows?': type(RowSchema).array().describe('The updated rows.'),
})
  .describe('Response message for TablesService.BatchUpdateRows.')
  .configure({ ref: 'BatchUpdateRowsResponse' })

export type BatchUpdateRowsResponse = typeof BatchUpdateRowsResponseSchema.infer

export const DateDetailsSchema = type({
  'hasTime?': type('boolean').describe('Whether the date column includes time.'),
})
  .describe('Details about a date column.')
  .configure({ ref: 'DateDetails' })

export type DateDetails = typeof DateDetailsSchema.infer

export const LabeledItemSchema = type({
  'id?': type('string').describe('Internal id associated with the item.'),
  'name?': type('string').describe('Display string as entered by user.'),
})
  .describe('A single item in a labeled column.')
  .configure({ ref: 'LabeledItem' })

export type LabeledItem = typeof LabeledItemSchema.infer

export const LookupDetailsSchema = type({
  'relationshipColumn?': type('string').describe(
    'The name of the relationship column associated with the lookup.',
  ),
  'relationshipColumnId?': type('string').describe('The id of the relationship column.'),
})
  .describe('Details about a lookup column whose value comes from the associated relationship.')
  .configure({ ref: 'LookupDetails' })

export type LookupDetails = typeof LookupDetailsSchema.infer

export const RelationshipDetailsSchema = type({
  'linkedTable?': type('string').describe('The name of the table this relationship is linked to.'),
})
  .describe('Details about a relationship column.')
  .configure({ ref: 'RelationshipDetails' })

export type RelationshipDetails = typeof RelationshipDetailsSchema.infer

export const ColumnDescriptionSchema = type({
  'dataType?': type('string').describe(
    'Data type of the column Supported types are auto_id, boolean, boolean_list, creator, create_timestamp, date, dropdown, location, integer, integer_list, number, number_list, person, person_list, tags, check_list, text, text_list, update_timestamp, updater, relationship, file_attachment_list. These types directly map to the column types supported on Tables website.',
  ),
  'dateDetails?': DateDetailsSchema.describe('Optional. Additional details about a date column.'),
  'id?': type('string').describe('Internal id for a column.'),
  'labels?': type(LabeledItemSchema)
    .array()
    .describe(
      'Optional. Range of labeled values for the column. Some columns like tags and drop-downs limit the values to a set of possible values. We return the range of values in such cases to help clients implement better user data validation.',
    ),
  'lookupDetails?': LookupDetailsSchema.describe(
    'Optional. Indicates that this is a lookup column whose value is derived from the relationship column specified in the details. Lookup columns can not be updated directly. To change the value you must update the associated relationship column.',
  ),
  'multipleValuesDisallowed?': type('boolean').describe(
    'Optional. Indicates whether or not multiple values are allowed for array types where such a restriction is possible.',
  ),
  'name?': type('string').describe('column name'),
  'readonly?': type('boolean').describe(
    'Optional. Indicates that values for the column cannot be set by the user.',
  ),
  'relationshipDetails?': RelationshipDetailsSchema.describe(
    'Optional. Additional details about a relationship column. Specified when data_type is relationship.',
  ),
})
  .describe('Details on a column in the table.')
  .configure({ ref: 'ColumnDescription' })

export type ColumnDescription = typeof ColumnDescriptionSchema.infer

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const ListRowsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'rows?': type(RowSchema).array().describe('The rows from the specified table.'),
})
  .describe('Response message for TablesService.ListRows.')
  .configure({ ref: 'ListRowsResponse' })

export type ListRowsResponse = typeof ListRowsResponseSchema.infer

export const SavedViewSchema = type({
  'id?': type('string').describe('Internal id associated with the saved view.'),
  'name?': type('string').describe('Display name of the saved view.'),
})
  .describe('A saved view of a table. NextId: 3')
  .configure({ ref: 'SavedView' })

export type SavedView = typeof SavedViewSchema.infer

export const TableSchema = type({
  'columns?': type(ColumnDescriptionSchema)
    .array()
    .describe('List of columns in this table. Order of columns matches the display order.'),
  'createTime?': type('string').describe('Time when the table was created.'),
  'displayName?': type('string').describe('The human readable title of the table.'),
  'name?': type('string').describe(
    'The resource name of the table. Table names have the form `tables/{table}`.',
  ),
  'savedViews?': type(SavedViewSchema).array().describe('Saved views for this table.'),
  'timeZone?': type('string').describe(
    'The time zone of the table. IANA Time Zone Database time zone, e.g. "America/New_York".',
  ),
  'updateTime?': type('string').describe(
    'Time when the table was last updated excluding updates to individual rows',
  ),
})
  .describe('A single table. NextId: 8')
  .configure({ ref: 'Table' })

export type Table = typeof TableSchema.infer

export const ListTablesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'tables?': type(TableSchema).array().describe('The list of tables.'),
})
  .describe('Response message for TablesService.ListTables.')
  .configure({ ref: 'ListTablesResponse' })

export type ListTablesResponse = typeof ListTablesResponseSchema.infer

export const WorkspaceSchema = type({
  'createTime?': type('string').describe('Time when the workspace was created.'),
  'displayName?': type('string').describe('The human readable title of the workspace.'),
  'name?': type('string').describe(
    'The resource name of the workspace. Workspace names have the form `workspaces/{workspace}`.',
  ),
  'tables?': type(TableSchema).array().describe('The list of tables in the workspace.'),
  'updateTime?': type('string').describe('Time when the workspace was last updated.'),
})
  .describe('A single workspace.')
  .configure({ ref: 'Workspace' })

export type Workspace = typeof WorkspaceSchema.infer

export const ListWorkspacesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
  ),
  'workspaces?': type(WorkspaceSchema).array().describe('The list of workspaces.'),
})
  .describe('Response message for TablesService.ListWorkspaces.')
  .configure({ ref: 'ListWorkspacesResponse' })

export type ListWorkspacesResponse = typeof ListWorkspacesResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
