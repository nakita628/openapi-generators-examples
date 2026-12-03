import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('Time when the row was created.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
          ),
        ),
        updateTime: v.pipe(v.string(), v.description('Time when the row was last updated.')),
        values: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
          ),
        ),
      }),
    ),
    v.description('A single row in a table.'),
  ),
  v.metadata({ ref: 'Row' }),
)

export type Row = v.InferOutput<typeof RowSchema>

export const CreateRowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        parent: v.pipe(
          v.string(),
          v.description(
            'Required. The parent table where this row will be created. Format: tables/{table}',
          ),
        ),
        row: v.pipe(RowSchema, v.description('Required. The row to create.')),
        view: v.pipe(
          v.picklist(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']),
          v.description(
            'Optional. Column key to use for values in the row. Defaults to user entered name.',
          ),
        ),
      }),
    ),
    v.description('Request message for TablesService.CreateRow.'),
  ),
  v.metadata({ ref: 'CreateRowRequest' }),
)

export type CreateRowRequest = v.InferOutput<typeof CreateRowRequestSchema>

export const BatchCreateRowsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requests: v.pipe(
          v.array(CreateRowRequestSchema),
          v.description(
            'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
          ),
        ),
      }),
    ),
    v.description('Request message for TablesService.BatchCreateRows.'),
  ),
  v.metadata({ ref: 'BatchCreateRowsRequest' }),
)

export type BatchCreateRowsRequest = v.InferOutput<typeof BatchCreateRowsRequestSchema>

export const BatchCreateRowsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ rows: v.pipe(v.array(RowSchema), v.description('The created rows.')) })),
    v.description('Response message for TablesService.BatchCreateRows.'),
  ),
  v.metadata({ ref: 'BatchCreateRowsResponse' }),
)

export type BatchCreateRowsResponse = v.InferOutput<typeof BatchCreateRowsResponseSchema>

export const BatchDeleteRowsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        names: v.pipe(
          v.array(v.string()),
          v.description(
            'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
          ),
        ),
      }),
    ),
    v.description('Request message for TablesService.BatchDeleteRows'),
  ),
  v.metadata({ ref: 'BatchDeleteRowsRequest' }),
)

export type BatchDeleteRowsRequest = v.InferOutput<typeof BatchDeleteRowsRequestSchema>

export const UpdateRowRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        row: v.pipe(RowSchema, v.description('Required. The row to update.')),
        updateMask: v.pipe(v.string(), v.description('The list of fields to update.')),
        view: v.pipe(
          v.picklist(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']),
          v.description(
            'Optional. Column key to use for values in the row. Defaults to user entered name.',
          ),
        ),
      }),
    ),
    v.description('Request message for TablesService.UpdateRow.'),
  ),
  v.metadata({ ref: 'UpdateRowRequest' }),
)

export type UpdateRowRequest = v.InferOutput<typeof UpdateRowRequestSchema>

export const BatchUpdateRowsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requests: v.pipe(
          v.array(UpdateRowRequestSchema),
          v.description(
            'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
          ),
        ),
      }),
    ),
    v.description('Request message for TablesService.BatchUpdateRows.'),
  ),
  v.metadata({ ref: 'BatchUpdateRowsRequest' }),
)

export type BatchUpdateRowsRequest = v.InferOutput<typeof BatchUpdateRowsRequestSchema>

export const BatchUpdateRowsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ rows: v.pipe(v.array(RowSchema), v.description('The updated rows.')) })),
    v.description('Response message for TablesService.BatchUpdateRows.'),
  ),
  v.metadata({ ref: 'BatchUpdateRowsResponse' }),
)

export type BatchUpdateRowsResponse = v.InferOutput<typeof BatchUpdateRowsResponseSchema>

export const DateDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hasTime: v.pipe(v.boolean(), v.description('Whether the date column includes time.')),
      }),
    ),
    v.description('Details about a date column.'),
  ),
  v.metadata({ ref: 'DateDetails' }),
)

export type DateDetails = v.InferOutput<typeof DateDetailsSchema>

export const LabeledItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Internal id associated with the item.')),
        name: v.pipe(v.string(), v.description('Display string as entered by user.')),
      }),
    ),
    v.description('A single item in a labeled column.'),
  ),
  v.metadata({ ref: 'LabeledItem' }),
)

export type LabeledItem = v.InferOutput<typeof LabeledItemSchema>

export const LookupDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        relationshipColumn: v.pipe(
          v.string(),
          v.description('The name of the relationship column associated with the lookup.'),
        ),
        relationshipColumnId: v.pipe(
          v.string(),
          v.description('The id of the relationship column.'),
        ),
      }),
    ),
    v.description(
      'Details about a lookup column whose value comes from the associated relationship.',
    ),
  ),
  v.metadata({ ref: 'LookupDetails' }),
)

export type LookupDetails = v.InferOutput<typeof LookupDetailsSchema>

export const RelationshipDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        linkedTable: v.pipe(
          v.string(),
          v.description('The name of the table this relationship is linked to.'),
        ),
      }),
    ),
    v.description('Details about a relationship column.'),
  ),
  v.metadata({ ref: 'RelationshipDetails' }),
)

export type RelationshipDetails = v.InferOutput<typeof RelationshipDetailsSchema>

export const ColumnDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataType: v.pipe(
          v.string(),
          v.description(
            'Data type of the column Supported types are auto_id, boolean, boolean_list, creator, create_timestamp, date, dropdown, location, integer, integer_list, number, number_list, person, person_list, tags, check_list, text, text_list, update_timestamp, updater, relationship, file_attachment_list. These types directly map to the column types supported on Tables website.',
          ),
        ),
        dateDetails: v.pipe(
          DateDetailsSchema,
          v.description('Optional. Additional details about a date column.'),
        ),
        id: v.pipe(v.string(), v.description('Internal id for a column.')),
        labels: v.pipe(
          v.array(LabeledItemSchema),
          v.description(
            'Optional. Range of labeled values for the column. Some columns like tags and drop-downs limit the values to a set of possible values. We return the range of values in such cases to help clients implement better user data validation.',
          ),
        ),
        lookupDetails: v.pipe(
          LookupDetailsSchema,
          v.description(
            'Optional. Indicates that this is a lookup column whose value is derived from the relationship column specified in the details. Lookup columns can not be updated directly. To change the value you must update the associated relationship column.',
          ),
        ),
        multipleValuesDisallowed: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates whether or not multiple values are allowed for array types where such a restriction is possible.',
          ),
        ),
        name: v.pipe(v.string(), v.description('column name')),
        readonly: v.pipe(
          v.boolean(),
          v.description(
            'Optional. Indicates that values for the column cannot be set by the user.',
          ),
        ),
        relationshipDetails: v.pipe(
          RelationshipDetailsSchema,
          v.description(
            'Optional. Additional details about a relationship column. Specified when data_type is relationship.',
          ),
        ),
      }),
    ),
    v.description('Details on a column in the table.'),
  ),
  v.metadata({ ref: 'ColumnDescription' }),
)

export type ColumnDescription = v.InferOutput<typeof ColumnDescriptionSchema>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListRowsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
          ),
        ),
        rows: v.pipe(v.array(RowSchema), v.description('The rows from the specified table.')),
      }),
    ),
    v.description('Response message for TablesService.ListRows.'),
  ),
  v.metadata({ ref: 'ListRowsResponse' }),
)

export type ListRowsResponse = v.InferOutput<typeof ListRowsResponseSchema>

export const SavedViewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('Internal id associated with the saved view.')),
        name: v.pipe(v.string(), v.description('Display name of the saved view.')),
      }),
    ),
    v.description('A saved view of a table. NextId: 3'),
  ),
  v.metadata({ ref: 'SavedView' }),
)

export type SavedView = v.InferOutput<typeof SavedViewSchema>

export const TableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columns: v.pipe(
          v.array(ColumnDescriptionSchema),
          v.description(
            'List of columns in this table. Order of columns matches the display order.',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('Time when the table was created.')),
        displayName: v.pipe(v.string(), v.description('The human readable title of the table.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the table. Table names have the form `tables/{table}`.',
          ),
        ),
        savedViews: v.pipe(v.array(SavedViewSchema), v.description('Saved views for this table.')),
        timeZone: v.pipe(
          v.string(),
          v.description(
            'The time zone of the table. IANA Time Zone Database time zone, e.g. "America/New_York".',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Time when the table was last updated excluding updates to individual rows',
          ),
        ),
      }),
    ),
    v.description('A single table. NextId: 8'),
  ),
  v.metadata({ ref: 'Table' }),
)

export type Table = v.InferOutput<typeof TableSchema>

export const ListTablesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
          ),
        ),
        tables: v.pipe(v.array(TableSchema), v.description('The list of tables.')),
      }),
    ),
    v.description('Response message for TablesService.ListTables.'),
  ),
  v.metadata({ ref: 'ListTablesResponse' }),
)

export type ListTablesResponse = v.InferOutput<typeof ListTablesResponseSchema>

export const WorkspaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('Time when the workspace was created.')),
        displayName: v.pipe(
          v.string(),
          v.description('The human readable title of the workspace.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the workspace. Workspace names have the form `workspaces/{workspace}`.',
          ),
        ),
        tables: v.pipe(v.array(TableSchema), v.description('The list of tables in the workspace.')),
        updateTime: v.pipe(v.string(), v.description('Time when the workspace was last updated.')),
      }),
    ),
    v.description('A single workspace.'),
  ),
  v.metadata({ ref: 'Workspace' }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
          ),
        ),
        workspaces: v.pipe(v.array(WorkspaceSchema), v.description('The list of workspaces.')),
      }),
    ),
    v.description('Response message for TablesService.ListWorkspaces.'),
  ),
  v.metadata({ ref: 'ListWorkspacesResponse' }),
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
