import { Hono } from 'hono'
import {
  postWorkbooksWorkbookIdTablesTableIdRowsBatchcreateHandler,
  postWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteHandler,
  postWorkbooksWorkbookIdTablesTableIdRowsBatchupdateHandler,
  postWorkbooksWorkbookIdTablesTableIdRowsBatchupsertHandler,
  getWorkbooksWorkbookIdTablesTableIdImportJobIdHandler,
  postWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdHandler,
  getWorkbooksWorkbookIdTablesTableIdColumnsHandler,
  postWorkbooksWorkbookIdTablesTableIdRowsListHandler,
  getWorkbooksWorkbookIdTablesHandler,
  postWorkbooksWorkbookIdTablesTableIdRowsQueryHandler,
  postWorkbooksWorkbookIdTablesTableIdImportHandler,
} from '../routes'

export const workbooksHandler = new Hono()
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchcreate',
    postWorkbooksWorkbookIdTablesTableIdRowsBatchcreateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchdelete',
    postWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchupdate',
    postWorkbooksWorkbookIdTablesTableIdRowsBatchupdateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/batchupsert',
    postWorkbooksWorkbookIdTablesTableIdRowsBatchupsertHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workbooks/:workbookId/tables/:tableId/import/:jobId',
    getWorkbooksWorkbookIdTablesTableIdImportJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workbooks/:workbookId/apps/:appId/screens/:screenId/automations/:automationId',
    postWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workbooks/:workbookId/tables/:tableId/columns',
    getWorkbooksWorkbookIdTablesTableIdColumnsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/list',
    postWorkbooksWorkbookIdTablesTableIdRowsListHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/workbooks/:workbookId/tables',
    getWorkbooksWorkbookIdTablesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/rows/query',
    postWorkbooksWorkbookIdTablesTableIdRowsQueryHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/workbooks/:workbookId/tables/:tableId/import',
    postWorkbooksWorkbookIdTablesTableIdImportHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
