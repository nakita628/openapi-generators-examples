import { Type, Codec, type Static } from 'typebox'

export const RowSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Time when the row was created.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
      }),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Time when the row was last updated.' })),
    values: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
      }),
    ),
  },
  { description: 'A single row in a table.' },
)

export type Row = Static<typeof RowSchema>

export const CreateRowRequestSchema = Type.Object(
  {
    parent: Type.Optional(
      Type.String({
        description:
          'Required. The parent table where this row will be created. Format: tables/{table}',
      }),
    ),
    row: Type.Optional(RowSchema),
    view: Type.Optional(
      Type.Union([Type.Literal('VIEW_UNSPECIFIED'), Type.Literal('COLUMN_ID_VIEW')], {
        description:
          'Optional. Column key to use for values in the row. Defaults to user entered name.',
      }),
    ),
  },
  { description: 'Request message for TablesService.CreateRow.' },
)

export type CreateRowRequest = Static<typeof CreateRowRequestSchema>

export const BatchCreateRowsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(CreateRowRequestSchema, {
        description:
          'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
      }),
    ),
  },
  { description: 'Request message for TablesService.BatchCreateRows.' },
)

export type BatchCreateRowsRequest = Static<typeof BatchCreateRowsRequestSchema>

export const BatchCreateRowsResponseSchema = Type.Object(
  { rows: Type.Optional(Type.Array(RowSchema, { description: 'The created rows.' })) },
  { description: 'Response message for TablesService.BatchCreateRows.' },
)

export type BatchCreateRowsResponse = Static<typeof BatchCreateRowsResponseSchema>

export const BatchDeleteRowsRequestSchema = Type.Object(
  {
    names: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
      }),
    ),
  },
  { description: 'Request message for TablesService.BatchDeleteRows' },
)

export type BatchDeleteRowsRequest = Static<typeof BatchDeleteRowsRequestSchema>

export const UpdateRowRequestSchema = Type.Object(
  {
    row: Type.Optional(RowSchema),
    updateMask: Type.Optional(Type.String({ description: 'The list of fields to update.' })),
    view: Type.Optional(
      Type.Union([Type.Literal('VIEW_UNSPECIFIED'), Type.Literal('COLUMN_ID_VIEW')], {
        description:
          'Optional. Column key to use for values in the row. Defaults to user entered name.',
      }),
    ),
  },
  { description: 'Request message for TablesService.UpdateRow.' },
)

export type UpdateRowRequest = Static<typeof UpdateRowRequestSchema>

export const BatchUpdateRowsRequestSchema = Type.Object(
  {
    requests: Type.Optional(
      Type.Array(UpdateRowRequestSchema, {
        description:
          'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
      }),
    ),
  },
  { description: 'Request message for TablesService.BatchUpdateRows.' },
)

export type BatchUpdateRowsRequest = Static<typeof BatchUpdateRowsRequestSchema>

export const BatchUpdateRowsResponseSchema = Type.Object(
  { rows: Type.Optional(Type.Array(RowSchema, { description: 'The updated rows.' })) },
  { description: 'Response message for TablesService.BatchUpdateRows.' },
)

export type BatchUpdateRowsResponse = Static<typeof BatchUpdateRowsResponseSchema>

export const DateDetailsSchema = Type.Object(
  {
    hasTime: Type.Optional(Type.Boolean({ description: 'Whether the date column includes time.' })),
  },
  { description: 'Details about a date column.' },
)

export type DateDetails = Static<typeof DateDetailsSchema>

export const LabeledItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Internal id associated with the item.' })),
    name: Type.Optional(Type.String({ description: 'Display string as entered by user.' })),
  },
  { description: 'A single item in a labeled column.' },
)

export type LabeledItem = Static<typeof LabeledItemSchema>

export const LookupDetailsSchema = Type.Object(
  {
    relationshipColumn: Type.Optional(
      Type.String({
        description: 'The name of the relationship column associated with the lookup.',
      }),
    ),
    relationshipColumnId: Type.Optional(
      Type.String({ description: 'The id of the relationship column.' }),
    ),
  },
  {
    description:
      'Details about a lookup column whose value comes from the associated relationship.',
  },
)

export type LookupDetails = Static<typeof LookupDetailsSchema>

export const RelationshipDetailsSchema = Type.Object(
  {
    linkedTable: Type.Optional(
      Type.String({ description: 'The name of the table this relationship is linked to.' }),
    ),
  },
  { description: 'Details about a relationship column.' },
)

export type RelationshipDetails = Static<typeof RelationshipDetailsSchema>

export const ColumnDescriptionSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.String({
        description:
          'Data type of the column Supported types are auto_id, boolean, boolean_list, creator, create_timestamp, date, dropdown, location, integer, integer_list, number, number_list, person, person_list, tags, check_list, text, text_list, update_timestamp, updater, relationship, file_attachment_list. These types directly map to the column types supported on Tables website.',
      }),
    ),
    dateDetails: Type.Optional(DateDetailsSchema),
    id: Type.Optional(Type.String({ description: 'Internal id for a column.' })),
    labels: Type.Optional(
      Type.Array(LabeledItemSchema, {
        description:
          'Optional. Range of labeled values for the column. Some columns like tags and drop-downs limit the values to a set of possible values. We return the range of values in such cases to help clients implement better user data validation.',
      }),
    ),
    lookupDetails: Type.Optional(LookupDetailsSchema),
    multipleValuesDisallowed: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether or not multiple values are allowed for array types where such a restriction is possible.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'column name' })),
    readonly: Type.Optional(
      Type.Boolean({
        description: 'Optional. Indicates that values for the column cannot be set by the user.',
      }),
    ),
    relationshipDetails: Type.Optional(RelationshipDetailsSchema),
  },
  { description: 'Details on a column in the table.' },
)

export type ColumnDescription = Static<typeof ColumnDescriptionSchema>

export const EmptySchema = Type.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ListRowsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    rows: Type.Optional(
      Type.Array(RowSchema, { description: 'The rows from the specified table.' }),
    ),
  },
  { description: 'Response message for TablesService.ListRows.' },
)

export type ListRowsResponse = Static<typeof ListRowsResponseSchema>

export const SavedViewSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Internal id associated with the saved view.' })),
    name: Type.Optional(Type.String({ description: 'Display name of the saved view.' })),
  },
  { description: 'A saved view of a table. NextId: 3' },
)

export type SavedView = Static<typeof SavedViewSchema>

export const TableSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(ColumnDescriptionSchema, {
        description: 'List of columns in this table. Order of columns matches the display order.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Time when the table was created.' })),
    displayName: Type.Optional(
      Type.String({ description: 'The human readable title of the table.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The resource name of the table. Table names have the form `tables/{table}`.',
      }),
    ),
    savedViews: Type.Optional(
      Type.Array(SavedViewSchema, { description: 'Saved views for this table.' }),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'The time zone of the table. IANA Time Zone Database time zone, e.g. "America/New_York".',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Time when the table was last updated excluding updates to individual rows',
      }),
    ),
  },
  { description: 'A single table. NextId: 8' },
)

export type Table = Static<typeof TableSchema>

export const ListTablesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    tables: Type.Optional(Type.Array(TableSchema, { description: 'The list of tables.' })),
  },
  { description: 'Response message for TablesService.ListTables.' },
)

export type ListTablesResponse = Static<typeof ListTablesResponseSchema>

export const WorkspaceSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'Time when the workspace was created.' })),
    displayName: Type.Optional(
      Type.String({ description: 'The human readable title of the workspace.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the workspace. Workspace names have the form `workspaces/{workspace}`.',
      }),
    ),
    tables: Type.Optional(
      Type.Array(TableSchema, { description: 'The list of tables in the workspace.' }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Time when the workspace was last updated.' }),
    ),
  },
  { description: 'A single workspace.' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    workspaces: Type.Optional(
      Type.Array(WorkspaceSchema, { description: 'The list of workspaces.' }),
    ),
  },
  { description: 'Response message for TablesService.ListWorkspaces.' },
)

export type ListWorkspacesResponse = Static<typeof ListWorkspacesResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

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
