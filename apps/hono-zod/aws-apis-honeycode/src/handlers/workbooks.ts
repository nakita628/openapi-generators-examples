import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateRowDataSchema,
  RowIdSchema,
  UpdateRowDataSchema,
  UpsertRowDataSchema,
  VariableValueSchema,
  FormulaSchema,
  ImportDataSourceConfigSchema,
  DestinationOptionsSchema,
  DelimitedTextImportOptionsSchema,
} from '../components'

export const workbooksHandler = new Hono()
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchcreate',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        rowsToCreate: z
          .array(CreateRowDataSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
          }),
        clientRequestToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(32)
          .max(64)
          .meta({
            description:
              '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchdelete',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        rowIds: z
          .array(RowIdSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
          }),
        clientRequestToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(32)
          .max(64)
          .meta({
            description:
              '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchupdate',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        rowsToUpdate: z
          .array(UpdateRowDataSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
          }),
        clientRequestToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(32)
          .max(64)
          .meta({
            description:
              '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchupsert',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        rowsToUpsert: z
          .array(UpsertRowDataSchema)
          .meta({
            description:
              '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
          }),
        clientRequestToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(32)
          .max(64)
          .meta({
            description:
              '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workbooks/:workbookId/tables/:tableId/import/:jobId',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        jobId: z
          .string()
          .regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/apps/:appId/screens/:screenId/automations/:automationId',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        appId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        screenId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        automationId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        variables: z
          .record(z.string(), VariableValueSchema)
          .meta({
            description:
              ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
          })
          .exactOptional(),
        rowId: z
          .string()
          .regex(
            /row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
          )
          .length(77)
          .meta({
            description:
              ' The row ID for the automation if the automation is defined inside a block with source or list. ',
          })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(32)
          .max(64)
          .meta({
            description:
              '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workbooks/:workbookId/tables/:tableId/columns',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(1)
          .max(1024)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/list',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        rowIds: z
          .array(RowIdSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description: 'The maximum number of rows to return in each page of the results.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workbooks/:workbookId/tables',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(1)
          .max(1024)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/query',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        filterFormula: z
          .object({
            formula: z
              .intersection(
                FormulaSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
                  }),
              )
              .exactOptional(),
            contextRowId: z
              .intersection(
                RowIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
          }),
        maxResults: z
          .int()
          .min(1)
          .max(100)
          .meta({
            description: 'The maximum number of rows to return in each page of the results.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/import',
    sValidator(
      'param',
      z.object({
        workbookId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
        tableId: z
          .string()
          .regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .length(36),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        dataSource: z
          .object({
            dataSourceConfig: z
              .intersection(
                ImportDataSourceConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration parameters for the data source of the import',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that has details about the source of the data that was submitted for import.',
          }),
        dataFormat: z
          .literal('DELIMITED_TEXT')
          .meta({
            description:
              ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
          }),
        importOptions: z
          .object({
            destinationOptions: z
              .intersection(
                DestinationOptionsSchema,
                z
                  .any()
                  .meta({
                    description: 'Options relating to the destination of the import request.',
                  }),
              )
              .exactOptional(),
            delimitedTextOptions: z
              .intersection(
                DelimitedTextImportOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'An object that contains the options specified by the sumitter of the import request.',
          }),
        clientRequestToken: z
          .string()
          .regex(/^(?!\s*$).+/)
          .min(32)
          .max(64)
          .meta({
            description:
              '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
