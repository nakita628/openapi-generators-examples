import { t } from 'elysia'

export const RowSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Time when the row was created.' })),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
      }),
    ),
    updateTime: t.Optional(t.String({ description: 'Time when the row was last updated.' })),
    values: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
      }),
    ),
  },
  { description: 'A single row in a table.' },
)

export const CreateRowRequestSchema = t.Object(
  {
    parent: t.Optional(
      t.String({
        description:
          'Required. The parent table where this row will be created. Format: tables/{table}',
      }),
    ),
    row: t.Optional(RowSchema),
    view: t.Optional(
      t.UnionEnum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'], {
        description:
          'Optional. Column key to use for values in the row. Defaults to user entered name.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for TablesService.CreateRow.' },
)

export const BatchCreateRowsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(CreateRowRequestSchema, {
        description:
          'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
      }),
    ),
  },
  { description: 'Request message for TablesService.BatchCreateRows.' },
)

export const BatchCreateRowsResponseSchema = t.Object(
  { rows: t.Optional(t.Array(RowSchema, { description: 'The created rows.' })) },
  { description: 'Response message for TablesService.BatchCreateRows.' },
)

export const BatchDeleteRowsRequestSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
      }),
    ),
  },
  { description: 'Request message for TablesService.BatchDeleteRows' },
)

export const UpdateRowRequestSchema = t.Object(
  {
    row: t.Optional(RowSchema),
    updateMask: t.Optional(t.String({ description: 'The list of fields to update.' })),
    view: t.Optional(
      t.UnionEnum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'], {
        description:
          'Optional. Column key to use for values in the row. Defaults to user entered name.',
        default: undefined,
      }),
    ),
  },
  { description: 'Request message for TablesService.UpdateRow.' },
)

export const BatchUpdateRowsRequestSchema = t.Object(
  {
    requests: t.Optional(
      t.Array(UpdateRowRequestSchema, {
        description:
          'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
      }),
    ),
  },
  { description: 'Request message for TablesService.BatchUpdateRows.' },
)

export const BatchUpdateRowsResponseSchema = t.Object(
  { rows: t.Optional(t.Array(RowSchema, { description: 'The updated rows.' })) },
  { description: 'Response message for TablesService.BatchUpdateRows.' },
)

export const DateDetailsSchema = t.Object(
  { hasTime: t.Optional(t.Boolean({ description: 'Whether the date column includes time.' })) },
  { description: 'Details about a date column.' },
)

export const LabeledItemSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Internal id associated with the item.' })),
    name: t.Optional(t.String({ description: 'Display string as entered by user.' })),
  },
  { description: 'A single item in a labeled column.' },
)

export const LookupDetailsSchema = t.Object(
  {
    relationshipColumn: t.Optional(
      t.String({ description: 'The name of the relationship column associated with the lookup.' }),
    ),
    relationshipColumnId: t.Optional(
      t.String({ description: 'The id of the relationship column.' }),
    ),
  },
  {
    description:
      'Details about a lookup column whose value comes from the associated relationship.',
  },
)

export const RelationshipDetailsSchema = t.Object(
  {
    linkedTable: t.Optional(
      t.String({ description: 'The name of the table this relationship is linked to.' }),
    ),
  },
  { description: 'Details about a relationship column.' },
)

export const ColumnDescriptionSchema = t.Object(
  {
    dataType: t.Optional(
      t.String({
        description:
          'Data type of the column Supported types are auto_id, boolean, boolean_list, creator, create_timestamp, date, dropdown, location, integer, integer_list, number, number_list, person, person_list, tags, check_list, text, text_list, update_timestamp, updater, relationship, file_attachment_list. These types directly map to the column types supported on Tables website.',
      }),
    ),
    dateDetails: t.Optional(DateDetailsSchema),
    id: t.Optional(t.String({ description: 'Internal id for a column.' })),
    labels: t.Optional(
      t.Array(LabeledItemSchema, {
        description:
          'Optional. Range of labeled values for the column. Some columns like tags and drop-downs limit the values to a set of possible values. We return the range of values in such cases to help clients implement better user data validation.',
      }),
    ),
    lookupDetails: t.Optional(LookupDetailsSchema),
    multipleValuesDisallowed: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether or not multiple values are allowed for array types where such a restriction is possible.',
      }),
    ),
    name: t.Optional(t.String({ description: 'column name' })),
    readonly: t.Optional(
      t.Boolean({
        description: 'Optional. Indicates that values for the column cannot be set by the user.',
      }),
    ),
    relationshipDetails: t.Optional(RelationshipDetailsSchema),
  },
  { description: 'Details on a column in the table.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ListRowsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    rows: t.Optional(t.Array(RowSchema, { description: 'The rows from the specified table.' })),
  },
  { description: 'Response message for TablesService.ListRows.' },
)

export const SavedViewSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Internal id associated with the saved view.' })),
    name: t.Optional(t.String({ description: 'Display name of the saved view.' })),
  },
  { description: 'A saved view of a table. NextId: 3' },
)

export const TableSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(ColumnDescriptionSchema, {
        description: 'List of columns in this table. Order of columns matches the display order.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'Time when the table was created.' })),
    displayName: t.Optional(t.String({ description: 'The human readable title of the table.' })),
    name: t.Optional(
      t.String({
        description: 'The resource name of the table. Table names have the form `tables/{table}`.',
      }),
    ),
    savedViews: t.Optional(
      t.Array(SavedViewSchema, { description: 'Saved views for this table.' }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'The time zone of the table. IANA Time Zone Database time zone, e.g. "America/New_York".',
      }),
    ),
    updateTime: t.Optional(
      t.String({
        description: 'Time when the table was last updated excluding updates to individual rows',
      }),
    ),
  },
  { description: 'A single table. NextId: 8' },
)

export const ListTablesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    tables: t.Optional(t.Array(TableSchema, { description: 'The list of tables.' })),
  },
  { description: 'Response message for TablesService.ListTables.' },
)

export const WorkspaceSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Time when the workspace was created.' })),
    displayName: t.Optional(
      t.String({ description: 'The human readable title of the workspace.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the workspace. Workspace names have the form `workspaces/{workspace}`.',
      }),
    ),
    tables: t.Optional(
      t.Array(TableSchema, { description: 'The list of tables in the workspace.' }),
    ),
    updateTime: t.Optional(t.String({ description: 'Time when the workspace was last updated.' })),
  },
  { description: 'A single workspace.' },
)

export const ListWorkspacesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      }),
    ),
    workspaces: t.Optional(t.Array(WorkspaceSchema, { description: 'The list of workspaces.' })),
  },
  { description: 'Response message for TablesService.ListWorkspaces.' },
)
