import { t, type UnwrapSchema } from 'elysia'
import {
  CreateRowDataSchema,
  DelimitedTextImportOptionsSchema,
  DestinationOptionsSchema,
  FormulaSchema,
  ImportDataSourceConfigSchema,
  RowIdSchema,
  UpdateRowDataSchema,
  UpsertRowDataSchema,
  VariableValueSchema,
} from '../../components/schemas'

export const WorkbooksModel = {
  BatchCreateTableRowsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchCreateTableRowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchCreateTableRowsBody: t.Object({
    rowsToCreate: t.Array(CreateRowDataSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
    }),
    clientRequestToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 32,
        maxLength: 64,
        description:
          '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
    ),
  }),
  BatchDeleteTableRowsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchDeleteTableRowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteTableRowsBody: t.Object({
    rowIds: t.Array(RowIdSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
    }),
    clientRequestToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 32,
        maxLength: 64,
        description:
          '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
    ),
  }),
  BatchUpdateTableRowsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchUpdateTableRowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpdateTableRowsBody: t.Object({
    rowsToUpdate: t.Array(UpdateRowDataSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
    }),
    clientRequestToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 32,
        maxLength: 64,
        description:
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
    ),
  }),
  BatchUpsertTableRowsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchUpsertTableRowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchUpsertTableRowsBody: t.Object({
    rowsToUpsert: t.Array(UpsertRowDataSchema, {
      description:
        '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
    }),
    clientRequestToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 32,
        maxLength: 64,
        description:
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
    ),
  }),
  DescribeTableDataImportJobParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    jobId: t.String({
      pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
      minLength: 1,
      maxLength: 100,
    }),
  }),
  DescribeTableDataImportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InvokeScreenAutomationParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    appId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    screenId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    automationId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  InvokeScreenAutomationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  InvokeScreenAutomationBody: t.Object({
    variables: t.Optional(
      t.Record(t.String(), VariableValueSchema, {
        description:
          ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
      }),
    ),
    rowId: t.Optional(
      t.String({
        pattern:
          'row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
        minLength: 77,
        maxLength: 77,
        description:
          ' The row ID for the automation if the automation is defined inside a block with source or list. ',
      }),
    ),
    clientRequestToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 32,
        maxLength: 64,
        description:
          '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
    ),
  }),
  ListTableColumnsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  ListTableColumnsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '^(?!\\s*$).+', minLength: 1, maxLength: 1024 })),
  }),
  ListTableColumnsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTableRowsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  ListTableRowsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListTableRowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTableRowsBody: t.Object({
    rowIds: t.Optional(
      t.Array(RowIdSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of rows to return in each page of the results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 1,
        maxLength: 1024,
        description:
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
      }),
    ),
  }),
  ListTablesParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  ListTablesQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    nextToken: t.Optional(t.String({ pattern: '^(?!\\s*$).+', minLength: 1, maxLength: 1024 })),
  }),
  ListTablesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  QueryTableRowsParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  QueryTableRowsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  QueryTableRowsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  QueryTableRowsBody: t.Object({
    filterFormula: t.Object(
      {
        formula: t.Optional(t.Intersect([FormulaSchema, t.Unknown()])),
        contextRowId: t.Optional(t.Intersect([RowIdSchema, t.Unknown()])),
      },
      {
        description:
          ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
      },
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of rows to return in each page of the results.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^(?!\\s*$).+',
        minLength: 1,
        maxLength: 1024,
        description:
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
      }),
    ),
  }),
  StartTableDataImportJobParams: t.Object({
    workbookId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
    tableId: t.String({
      pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  StartTableDataImportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartTableDataImportJobBody: t.Object({
    dataSource: t.Object(
      { dataSourceConfig: t.Optional(t.Intersect([ImportDataSourceConfigSchema, t.Unknown()])) },
      {
        description:
          'An object that has details about the source of the data that was submitted for import.',
      },
    ),
    dataFormat: t.Literal('DELIMITED_TEXT', {
      description:
        ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
    }),
    importOptions: t.Object(
      {
        destinationOptions: t.Optional(t.Intersect([DestinationOptionsSchema, t.Unknown()])),
        delimitedTextOptions: t.Optional(
          t.Intersect([DelimitedTextImportOptionsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'An object that contains the options specified by the sumitter of the import request.',
      },
    ),
    clientRequestToken: t.String({
      pattern: '^(?!\\s*$).+',
      minLength: 32,
      maxLength: 64,
      description:
        '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    }),
  }),
} as const

export type WorkbooksModel = {
  [k in keyof typeof WorkbooksModel]: UnwrapSchema<(typeof WorkbooksModel)[k]>
}
