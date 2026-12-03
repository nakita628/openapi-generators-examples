import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BatchCreateTableRowsResultSchema,
  CreateRowDataSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  RequestTimeoutExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  BatchDeleteTableRowsResultSchema,
  RowIdSchema,
  BatchUpdateTableRowsResultSchema,
  UpdateRowDataSchema,
  BatchUpsertTableRowsResultSchema,
  UpsertRowDataSchema,
  DescribeTableDataImportJobResultSchema,
  VariableValueSchema,
  InvokeScreenAutomationResultSchema,
  AutomationExecutionExceptionSchema,
  AutomationExecutionTimeoutExceptionSchema,
  ListTableColumnsResultSchema,
  ListTableRowsResultSchema,
  ListTablesResultSchema,
  QueryTableRowsResultSchema,
  FormulaSchema,
  StartTableDataImportJobResultSchema,
  ImportDataSourceConfigSchema,
  DestinationOptionsSchema,
  DelimitedTextImportOptionsSchema,
} from '../components'

export const workbooksHandler = new Hono()
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchcreate',
    describeRoute({
      operationId: 'BatchCreateTableRows',
      description:
        '<p> The BatchCreateTableRows API allows you to create one or more rows at the end of a table in a workbook. The API allows you to specify the values to set in some or all of the columns in the new rows. </p> <p> If a column is not explicitly set in a specific row, then the column level formula specified in the table will be applied to the new row. If there is no column level formula but the last row of the table has a formula, then that formula will be copied down to the new row. If there is no column level formula and no formula in the last row of the table, then that column will be left blank for the new rows. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchCreateTableRowsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '487': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        rowsToCreate: v.pipe(
          v.pipe(v.array(CreateRowDataSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
          ),
        ),
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
            v.description(
              '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchdelete',
    describeRoute({
      operationId: 'BatchDeleteTableRows',
      description:
        ' The BatchDeleteTableRows API allows you to delete one or more rows from a table in a workbook. You need to specify the ids of the rows that you want to delete from the table. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchDeleteTableRowsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '485': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        rowIds: v.pipe(
          v.pipe(v.array(RowIdSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
          ),
        ),
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
            v.description(
              '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchupdate',
    describeRoute({
      operationId: 'BatchUpdateTableRows',
      description:
        '<p> The BatchUpdateTableRows API allows you to update one or more rows in a table in a workbook. </p> <p> You can specify the values to set in some or all of the columns in the table for the specified rows. If a column is not explicitly specified in a particular row, then that column will not be updated for that row. To clear out the data in a specific cell, you need to set the value as an empty string (""). </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchUpdateTableRowsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '485': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        rowsToUpdate: v.pipe(
          v.pipe(v.array(UpdateRowDataSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
          ),
        ),
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
            v.description(
              '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchupsert',
    describeRoute({
      operationId: 'BatchUpsertTableRows',
      description:
        '<p> The BatchUpsertTableRows API allows you to upsert one or more rows in a table. The upsert operation takes a filter expression as input and evaluates it to find matching rows on the destination table. If matching rows are found, it will update the cells in the matching rows to new values specified in the request. If no matching rows are found, a new row is added at the end of the table and the cells in that row are set to the new values specified in the request. </p> <p> You can specify the values to set in some or all of the columns in the table for the matching or newly appended rows. If a column is not explicitly specified for a particular row, then that column will not be updated for that row. To clear out the data in a specific cell, you need to set the value as an empty string (""). </p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BatchUpsertTableRowsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '487': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        rowsToUpsert: v.pipe(
          v.array(UpsertRowDataSchema),
          v.description(
            '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
          ),
        ),
        clientRequestToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
            v.description(
              '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workbooks/:workbookId/tables/:tableId/import/:jobId',
    describeRoute({
      operationId: 'DescribeTableDataImportJob',
      description:
        ' The DescribeTableDataImportJob API allows you to retrieve the status and details of a table data import job. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeTableDataImportJobResultSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '486': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        jobId: v.pipe(
          v.string(),
          v.regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/apps/:appId/screens/:screenId/automations/:automationId',
    describeRoute({
      operationId: 'InvokeScreenAutomation',
      description:
        ' The InvokeScreenAutomation API allows invoking an action defined in a screen in a Honeycode app. The API allows setting local variables, which can then be used in the automation being invoked. This allows automating the Honeycode app interactions to write, update or delete data in the workbook. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(InvokeScreenAutomationResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'AutomationExecutionException',
          content: { 'application/json': { schema: resolver(AutomationExecutionExceptionSchema) } },
        },
        '487': {
          description: 'AutomationExecutionTimeoutException',
          content: {
            'application/json': { schema: resolver(AutomationExecutionTimeoutExceptionSchema) },
          },
        },
        '488': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '489': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        appId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        screenId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        automationId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          variables: v.pipe(
            v.record(v.string(), VariableValueSchema),
            v.description(
              ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
            ),
          ),
          rowId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
              ),
              v.codePoints(77),
            ),
            v.description(
              ' The row ID for the automation if the automation is defined inside a block with source or list. ',
            ),
          ),
          clientRequestToken: v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
            v.description(
              '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workbooks/:workbookId/tables/:tableId/columns',
    describeRoute({
      operationId: 'ListTableColumns',
      description:
        ' The ListTableColumns API allows you to retrieve a list of all the columns in a table in a workbook. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTableColumnsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^(?!\s*$).+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/list',
    describeRoute({
      operationId: 'ListTableRows',
      description:
        ' The ListTableRows API allows you to retrieve a list of all the rows in a table in a workbook. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTableRowsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '485': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '486': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          rowIds: v.pipe(
            v.pipe(v.array(RowIdSchema), v.minLength(1), v.maxLength(100)),
            v.description(
              ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of rows to return in each page of the results.'),
          ),
          nextToken: v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workbooks/:workbookId/tables',
    describeRoute({
      operationId: 'ListTables',
      description:
        ' The ListTables API allows you to retrieve a list of all the tables in a workbook. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTablesResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^(?!\s*$).+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/query',
    describeRoute({
      operationId: 'QueryTableRows',
      description:
        ' The QueryTableRows API allows you to use a filter formula to query for specific rows in a table. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(QueryTableRowsResultSchema) } },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '486': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        filterFormula: v.pipe(
          v.partial(
            v.object({
              formula: v.intersect([
                FormulaSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
                  ),
                ),
              ]),
              contextRowId: v.intersect([
                RowIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of rows to return in each page of the results.'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/import',
    describeRoute({
      operationId: 'StartTableDataImportJob',
      description:
        ' The StartTableDataImportJob API allows you to start an import job on a table. This API will only return the id of the job that was started. To find out the status of the import request, you need to call the DescribeTableDataImportJob API. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartTableDataImportJobResultSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '485': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '486': {
          description: 'RequestTimeoutException',
          content: { 'application/json': { schema: resolver(RequestTimeoutExceptionSchema) } },
        },
        '487': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        workbookId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
        tableId: v.pipe(
          v.string(),
          v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
          v.codePoints(36),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        dataSource: v.pipe(
          v.partial(
            v.object({
              dataSourceConfig: v.intersect([
                ImportDataSourceConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('The configuration parameters for the data source of the import'),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that has details about the source of the data that was submitted for import.',
          ),
        ),
        dataFormat: v.pipe(
          v.literal('DELIMITED_TEXT'),
          v.description(
            ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
          ),
        ),
        importOptions: v.pipe(
          v.partial(
            v.object({
              destinationOptions: v.intersect([
                DestinationOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description('Options relating to the destination of the import request.'),
                ),
              ]),
              delimitedTextOptions: v.intersect([
                DelimitedTextImportOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'An object that contains the options specified by the sumitter of the import request.',
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
          v.description(
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
