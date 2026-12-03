import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RowSchema = v.pipe(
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
)

export type Row = v.InferOutput<typeof RowSchema>

export const CreateRowRequestSchema = v.pipe(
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
)

export type CreateRowRequest = v.InferOutput<typeof CreateRowRequestSchema>

export const BatchCreateRowsRequestSchema = v.pipe(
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
)

export type BatchCreateRowsRequest = v.InferOutput<typeof BatchCreateRowsRequestSchema>

export const BatchCreateRowsResponseSchema = v.pipe(
  v.partial(v.object({ rows: v.pipe(v.array(RowSchema), v.description('The created rows.')) })),
  v.description('Response message for TablesService.BatchCreateRows.'),
)

export type BatchCreateRowsResponse = v.InferOutput<typeof BatchCreateRowsResponseSchema>

export const BatchDeleteRowsRequestSchema = v.pipe(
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
)

export type BatchDeleteRowsRequest = v.InferOutput<typeof BatchDeleteRowsRequestSchema>

export const UpdateRowRequestSchema = v.pipe(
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
)

export type UpdateRowRequest = v.InferOutput<typeof UpdateRowRequestSchema>

export const BatchUpdateRowsRequestSchema = v.pipe(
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
)

export type BatchUpdateRowsRequest = v.InferOutput<typeof BatchUpdateRowsRequestSchema>

export const BatchUpdateRowsResponseSchema = v.pipe(
  v.partial(v.object({ rows: v.pipe(v.array(RowSchema), v.description('The updated rows.')) })),
  v.description('Response message for TablesService.BatchUpdateRows.'),
)

export type BatchUpdateRowsResponse = v.InferOutput<typeof BatchUpdateRowsResponseSchema>

export const DateDetailsSchema = v.pipe(
  v.partial(
    v.object({
      hasTime: v.pipe(v.boolean(), v.description('Whether the date column includes time.')),
    }),
  ),
  v.description('Details about a date column.'),
)

export type DateDetails = v.InferOutput<typeof DateDetailsSchema>

export const LabeledItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Internal id associated with the item.')),
      name: v.pipe(v.string(), v.description('Display string as entered by user.')),
    }),
  ),
  v.description('A single item in a labeled column.'),
)

export type LabeledItem = v.InferOutput<typeof LabeledItemSchema>

export const LookupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      relationshipColumn: v.pipe(
        v.string(),
        v.description('The name of the relationship column associated with the lookup.'),
      ),
      relationshipColumnId: v.pipe(v.string(), v.description('The id of the relationship column.')),
    }),
  ),
  v.description(
    'Details about a lookup column whose value comes from the associated relationship.',
  ),
)

export type LookupDetails = v.InferOutput<typeof LookupDetailsSchema>

export const RelationshipDetailsSchema = v.pipe(
  v.partial(
    v.object({
      linkedTable: v.pipe(
        v.string(),
        v.description('The name of the table this relationship is linked to.'),
      ),
    }),
  ),
  v.description('Details about a relationship column.'),
)

export type RelationshipDetails = v.InferOutput<typeof RelationshipDetailsSchema>

export const ColumnDescriptionSchema = v.pipe(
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
        v.description('Optional. Indicates that values for the column cannot be set by the user.'),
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
)

export type ColumnDescription = v.InferOutput<typeof ColumnDescriptionSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ListRowsResponseSchema = v.pipe(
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
)

export type ListRowsResponse = v.InferOutput<typeof ListRowsResponseSchema>

export const SavedViewSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Internal id associated with the saved view.')),
      name: v.pipe(v.string(), v.description('Display name of the saved view.')),
    }),
  ),
  v.description('A saved view of a table. NextId: 3'),
)

export type SavedView = v.InferOutput<typeof SavedViewSchema>

export const TableSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(ColumnDescriptionSchema),
        v.description('List of columns in this table. Order of columns matches the display order.'),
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
        v.description('Time when the table was last updated excluding updates to individual rows'),
      ),
    }),
  ),
  v.description('A single table. NextId: 8'),
)

export type Table = v.InferOutput<typeof TableSchema>

export const ListTablesResponseSchema = v.pipe(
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
)

export type ListTablesResponse = v.InferOutput<typeof ListTablesResponseSchema>

export const WorkspaceSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Time when the workspace was created.')),
      displayName: v.pipe(v.string(), v.description('The human readable title of the workspace.')),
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
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = v.pipe(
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
)

export type ListWorkspacesResponse = v.InferOutput<typeof ListWorkspacesResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListTablesResponseSchema,
})

export const getV1alpha1WorkspacesHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListWorkspacesResponseSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']),
    }),
  ),
  response: WorkspaceSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1alpha1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']),
    }),
  ),
  json: RowSchema,
  response: RowSchema,
})

export const getV1alpha1ParentRowsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']),
    }),
  ),
  response: ListRowsResponseSchema,
})

export const postV1alpha1ParentRowsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      view: v.picklist(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']),
    }),
  ),
  json: RowSchema,
  response: RowSchema,
})

export const postV1alpha1ParentRowsBatchCreateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchCreateRowsRequestSchema,
  response: BatchCreateRowsResponseSchema,
})

export const postV1alpha1ParentRowsBatchDeleteHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchDeleteRowsRequestSchema,
  response: EmptySchema,
})

export const postV1alpha1ParentRowsBatchUpdateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BatchUpdateRowsRequestSchema,
  response: BatchUpdateRowsResponseSchema,
})
