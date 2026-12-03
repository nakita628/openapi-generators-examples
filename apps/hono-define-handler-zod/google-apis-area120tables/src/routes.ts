import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RowSchema = z
  .object({
    createTime: z.string().meta({ description: 'Time when the row was created.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the row. Row names have the form `tables/{table}/rows/{row}`. The name is ignored when creating a row.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Time when the row was last updated.' })
      .exactOptional(),
    values: z
      .record(z.string(), z.any())
      .meta({
        description:
          'The values of the row. This is a map of column key to value. Key is user entered name(default) or the internal column id based on the view in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single row in a table.' })

export type Row = z.infer<typeof RowSchema>

export const CreateRowRequestSchema = z
  .object({
    parent: z
      .string()
      .meta({
        description:
          'Required. The parent table where this row will be created. Format: tables/{table}',
      })
      .exactOptional(),
    row: RowSchema.meta({ description: 'Required. The row to create.' }).exactOptional(),
    view: z
      .enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'])
      .meta({
        description:
          'Optional. Column key to use for values in the row. Defaults to user entered name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TablesService.CreateRow.' })

export type CreateRowRequest = z.infer<typeof CreateRowRequestSchema>

export const BatchCreateRowsRequestSchema = z
  .object({
    requests: z
      .array(CreateRowRequestSchema)
      .meta({
        description:
          'Required. The request message specifying the rows to create. A maximum of 500 rows can be created in a single batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TablesService.BatchCreateRows.' })

export type BatchCreateRowsRequest = z.infer<typeof BatchCreateRowsRequestSchema>

export const BatchCreateRowsResponseSchema = z
  .object({ rows: z.array(RowSchema).meta({ description: 'The created rows.' }).exactOptional() })
  .meta({ description: 'Response message for TablesService.BatchCreateRows.' })

export type BatchCreateRowsResponse = z.infer<typeof BatchCreateRowsResponseSchema>

export const BatchDeleteRowsRequestSchema = z
  .object({
    names: z
      .array(z.string())
      .meta({
        description:
          'Required. The names of the rows to delete. All rows must belong to the parent table or else the entire batch will fail. A maximum of 500 rows can be deleted in a batch. Format: tables/{table}/rows/{row}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TablesService.BatchDeleteRows' })

export type BatchDeleteRowsRequest = z.infer<typeof BatchDeleteRowsRequestSchema>

export const UpdateRowRequestSchema = z
  .object({
    row: RowSchema.meta({ description: 'Required. The row to update.' }).exactOptional(),
    updateMask: z.string().meta({ description: 'The list of fields to update.' }).exactOptional(),
    view: z
      .enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW'])
      .meta({
        description:
          'Optional. Column key to use for values in the row. Defaults to user entered name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TablesService.UpdateRow.' })

export type UpdateRowRequest = z.infer<typeof UpdateRowRequestSchema>

export const BatchUpdateRowsRequestSchema = z
  .object({
    requests: z
      .array(UpdateRowRequestSchema)
      .meta({
        description:
          'Required. The request messages specifying the rows to update. A maximum of 500 rows can be modified in a single batch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for TablesService.BatchUpdateRows.' })

export type BatchUpdateRowsRequest = z.infer<typeof BatchUpdateRowsRequestSchema>

export const BatchUpdateRowsResponseSchema = z
  .object({ rows: z.array(RowSchema).meta({ description: 'The updated rows.' }).exactOptional() })
  .meta({ description: 'Response message for TablesService.BatchUpdateRows.' })

export type BatchUpdateRowsResponse = z.infer<typeof BatchUpdateRowsResponseSchema>

export const DateDetailsSchema = z
  .object({
    hasTime: z
      .boolean()
      .meta({ description: 'Whether the date column includes time.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a date column.' })

export type DateDetails = z.infer<typeof DateDetailsSchema>

export const LabeledItemSchema = z
  .object({
    id: z.string().meta({ description: 'Internal id associated with the item.' }).exactOptional(),
    name: z.string().meta({ description: 'Display string as entered by user.' }).exactOptional(),
  })
  .meta({ description: 'A single item in a labeled column.' })

export type LabeledItem = z.infer<typeof LabeledItemSchema>

export const LookupDetailsSchema = z
  .object({
    relationshipColumn: z
      .string()
      .meta({ description: 'The name of the relationship column associated with the lookup.' })
      .exactOptional(),
    relationshipColumnId: z
      .string()
      .meta({ description: 'The id of the relationship column.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a lookup column whose value comes from the associated relationship.',
  })

export type LookupDetails = z.infer<typeof LookupDetailsSchema>

export const RelationshipDetailsSchema = z
  .object({
    linkedTable: z
      .string()
      .meta({ description: 'The name of the table this relationship is linked to.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about a relationship column.' })

export type RelationshipDetails = z.infer<typeof RelationshipDetailsSchema>

export const ColumnDescriptionSchema = z
  .object({
    dataType: z
      .string()
      .meta({
        description:
          'Data type of the column Supported types are auto_id, boolean, boolean_list, creator, create_timestamp, date, dropdown, location, integer, integer_list, number, number_list, person, person_list, tags, check_list, text, text_list, update_timestamp, updater, relationship, file_attachment_list. These types directly map to the column types supported on Tables website.',
      })
      .exactOptional(),
    dateDetails: DateDetailsSchema.meta({
      description: 'Optional. Additional details about a date column.',
    }).exactOptional(),
    id: z.string().meta({ description: 'Internal id for a column.' }).exactOptional(),
    labels: z
      .array(LabeledItemSchema)
      .meta({
        description:
          'Optional. Range of labeled values for the column. Some columns like tags and drop-downs limit the values to a set of possible values. We return the range of values in such cases to help clients implement better user data validation.',
      })
      .exactOptional(),
    lookupDetails: LookupDetailsSchema.meta({
      description:
        'Optional. Indicates that this is a lookup column whose value is derived from the relationship column specified in the details. Lookup columns can not be updated directly. To change the value you must update the associated relationship column.',
    }).exactOptional(),
    multipleValuesDisallowed: z
      .boolean()
      .meta({
        description:
          'Optional. Indicates whether or not multiple values are allowed for array types where such a restriction is possible.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'column name' }).exactOptional(),
    readonly: z
      .boolean()
      .meta({
        description: 'Optional. Indicates that values for the column cannot be set by the user.',
      })
      .exactOptional(),
    relationshipDetails: RelationshipDetailsSchema.meta({
      description:
        'Optional. Additional details about a relationship column. Specified when data_type is relationship.',
    }).exactOptional(),
  })
  .meta({ description: 'Details on a column in the table.' })

export type ColumnDescription = z.infer<typeof ColumnDescriptionSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ListRowsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      })
      .exactOptional(),
    rows: z
      .array(RowSchema)
      .meta({ description: 'The rows from the specified table.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for TablesService.ListRows.' })

export type ListRowsResponse = z.infer<typeof ListRowsResponseSchema>

export const SavedViewSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Internal id associated with the saved view.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Display name of the saved view.' }).exactOptional(),
  })
  .meta({ description: 'A saved view of a table. NextId: 3' })

export type SavedView = z.infer<typeof SavedViewSchema>

export const TableSchema = z
  .object({
    columns: z
      .array(ColumnDescriptionSchema)
      .meta({
        description: 'List of columns in this table. Order of columns matches the display order.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Time when the table was created.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human readable title of the table.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The resource name of the table. Table names have the form `tables/{table}`.',
      })
      .exactOptional(),
    savedViews: z
      .array(SavedViewSchema)
      .meta({ description: 'Saved views for this table.' })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'The time zone of the table. IANA Time Zone Database time zone, e.g. "America/New_York".',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Time when the table was last updated excluding updates to individual rows',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single table. NextId: 8' })

export type Table = z.infer<typeof TableSchema>

export const ListTablesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      })
      .exactOptional(),
    tables: z.array(TableSchema).meta({ description: 'The list of tables.' }).exactOptional(),
  })
  .meta({ description: 'Response message for TablesService.ListTables.' })

export type ListTablesResponse = z.infer<typeof ListTablesResponseSchema>

export const WorkspaceSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Time when the workspace was created.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human readable title of the workspace.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the workspace. Workspace names have the form `workspaces/{workspace}`.',
      })
      .exactOptional(),
    tables: z
      .array(TableSchema)
      .meta({ description: 'The list of tables in the workspace.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Time when the workspace was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'A single workspace.' })

export type Workspace = z.infer<typeof WorkspaceSchema>

export const ListWorkspacesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token, which can be sent as `page_token` to retrieve the next page. If this field is empty, there are no subsequent pages.',
      })
      .exactOptional(),
    workspaces: z
      .array(WorkspaceSchema)
      .meta({ description: 'The list of workspaces.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for TablesService.ListWorkspaces.' })

export type ListWorkspacesResponse = z.infer<typeof ListWorkspacesResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListTablesResponseSchema,
})

export const getV1alpha1WorkspacesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWorkspacesResponseSchema,
})

export const getV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
  }),
  response: WorkspaceSchema,
})

export const deleteV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1alpha1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
  }),
  json: RowSchema,
  response: RowSchema,
})

export const getV1alpha1ParentRowsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
  }),
  response: ListRowsResponseSchema,
})

export const postV1alpha1ParentRowsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    view: z.enum(['VIEW_UNSPECIFIED', 'COLUMN_ID_VIEW']).exactOptional(),
  }),
  json: RowSchema,
  response: RowSchema,
})

export const postV1alpha1ParentRowsBatchCreateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchCreateRowsRequestSchema,
  response: BatchCreateRowsResponseSchema,
})

export const postV1alpha1ParentRowsBatchDeleteHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchDeleteRowsRequestSchema,
  response: EmptySchema,
})

export const postV1alpha1ParentRowsBatchUpdateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BatchUpdateRowsRequestSchema,
  response: BatchUpdateRowsResponseSchema,
})
