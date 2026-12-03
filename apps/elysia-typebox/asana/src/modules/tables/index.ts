import { Elysia } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldTableSettingCompactSchema,
  CustomFieldTableSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  RecordItemCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  TableCompactSchema,
  TableRequestSchema,
  TableResponseSchema,
  TableUpdateRequestSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { TablesModel } from './model'

export const tables = new Elysia()
  .model({
    AddCustomFieldSettingRequest: AddCustomFieldSettingRequestSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldCreateRequest: CustomFieldCreateRequestSchema,
    CustomFieldRequest: CustomFieldRequestSchema,
    CustomFieldTableSettingCompact: CustomFieldTableSettingCompactSchema,
    CustomFieldTableSettingResponse: CustomFieldTableSettingResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    RecordItemCompact: RecordItemCompactSchema,
    RemoveCustomFieldSettingRequest: RemoveCustomFieldSettingRequestSchema,
    TableCompact: TableCompactSchema,
    TableRequest: TableRequestSchema,
    TableResponse: TableResponseSchema,
    TableUpdateRequest: TableUpdateRequestSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/tables/:table_gid/records', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.getRecordsForTableParams,
    query: TablesModel.getRecordsForTableQuery,
    response: {
      200: TablesModel.getRecordsForTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Records'],
      summary: 'Get records in a table',
      description:
        '<b>Required scope: </b><code>records:read</code>\n\nReturns the compact records for all records in the given table.',
      operationId: 'getRecordsForTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['records:read'] }],
    },
  })
  .post('/tables', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TablesModel.createTableQuery,
    body: TablesModel.createTableBody,
    response: {
      201: TablesModel.createTableResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Create a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nCreates a new table in a workspace.\n\nReturns the full record of the newly created table.',
      operationId: 'createTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
    },
  })
  .get('/tables/:table_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.getTableParams,
    query: TablesModel.getTableQuery,
    response: {
      200: TablesModel.getTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Get a table',
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns the complete table record for a single table.',
      operationId: 'getTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    },
  })
  .put('/tables/:table_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.updateTableParams,
    query: TablesModel.updateTableQuery,
    body: TablesModel.updateTableBody,
    response: {
      200: TablesModel.updateTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Update a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nA specific, existing table can be updated by making a PUT request on\nthe URL for that table. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated table record.',
      operationId: 'updateTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
    },
  })
  .delete('/tables/:table_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.deleteTableParams,
    query: TablesModel.deleteTableQuery,
    response: {
      200: TablesModel.deleteTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Delete a table',
      description:
        '<b>Required scope: </b><code>tables:delete</code>\n\nA specific, existing table can be deleted by making a DELETE request\non the URL for that table.\n\nReturns an empty data record.',
      operationId: 'deleteTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:delete'] }],
    },
  })
  .post('/tables/:table_gid/addCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.addCustomFieldSettingForTableParams,
    query: TablesModel.addCustomFieldSettingForTableQuery,
    body: TablesModel.addCustomFieldSettingForTableBody,
    response: {
      200: TablesModel.addCustomFieldSettingForTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Add a custom field to a table',
      description:
        "<b>Required scope: </b><code>tables:write</code>\n\nCustom fields are associated with tables by way of custom field settings. This method creates a setting for the table.\nUnlike projects and portfolios, tables only support custom fields that are global (published) to the workspace. Reusing a non-global custom field, or creating a new field inline that isn't global, will fail with a `403 Forbidden` error.",
      operationId: 'addCustomFieldSettingForTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
    },
  })
  .post('/tables/:table_gid/removeCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TablesModel.removeCustomFieldSettingForTableParams,
    query: TablesModel.removeCustomFieldSettingForTableQuery,
    body: TablesModel.removeCustomFieldSettingForTableBody,
    response: {
      200: TablesModel.removeCustomFieldSettingForTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Remove a custom field from a table',
      description:
        '<b>Required scope: </b><code>tables:write</code>\n\nRemoves a custom field setting from a table.',
      operationId: 'removeCustomFieldSettingForTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:write'] }],
    },
  })
  .get('/tables/:table_gid/getCustomFieldSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.getCustomFieldSettingsForTableLegacyParams,
    query: TablesModel.getCustomFieldSettingsForTableLegacyQuery,
    response: {
      200: TablesModel.getCustomFieldSettingsForTableLegacyResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: "Get a table's custom field settings",
      description:
        "<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.\n\nDeprecated in favor of [Get a table's custom field settings](/reference/getcustomfieldsettingsfortable), which is otherwise identical. Kept for existing callers; new integrations should use the other endpoint instead.",
      operationId: 'getCustomFieldSettingsForTableLegacy',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    },
  })
  .get('/tables/:table_gid/custom_field_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TablesModel.getCustomFieldSettingsForTableParams,
    query: TablesModel.getCustomFieldSettingsForTableQuery,
    response: {
      200: TablesModel.getCustomFieldSettingsForTableResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: "Get a table's custom field settings",
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns a paginated list of the custom field settings for the given table.',
      operationId: 'getCustomFieldSettingsForTable',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
    },
  })
