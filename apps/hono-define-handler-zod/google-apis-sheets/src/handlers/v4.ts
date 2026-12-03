import { Hono } from 'hono'
import {
  postV4SpreadsheetsHandler,
  getV4SpreadsheetsSpreadsheetIdHandler,
  getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdHandler,
  postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchHandler,
  postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyToHandler,
  getV4SpreadsheetsSpreadsheetIdValuesRangeHandler,
  putV4SpreadsheetsSpreadsheetIdValuesRangeHandler,
  postV4SpreadsheetsSpreadsheetIdValuesRangeAppendHandler,
  postV4SpreadsheetsSpreadsheetIdValuesRangeClearHandler,
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearHandler,
  postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterHandler,
  getV4SpreadsheetsSpreadsheetIdValuesBatchGetHandler,
  postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterHandler,
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateHandler,
  postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterHandler,
  postV4SpreadsheetsSpreadsheetIdBatchUpdateHandler,
  postV4SpreadsheetsSpreadsheetIdGetByDataFilterHandler,
} from '../routes'

export const v4Handler = new Hono()
  .post(
    '/v4/spreadsheets',
    postV4SpreadsheetsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/spreadsheets/:spreadsheetId',
    getV4SpreadsheetsSpreadsheetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/spreadsheets/:spreadsheetId/developerMetadata/:metadataId',
    getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/developerMetadata:search',
    postV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/sheets/:sheetId:copyTo',
    postV4SpreadsheetsSpreadsheetIdSheetsSheetIdCopyToHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/spreadsheets/:spreadsheetId/values/:range',
    getV4SpreadsheetsSpreadsheetIdValuesRangeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/spreadsheets/:spreadsheetId/values/:range',
    putV4SpreadsheetsSpreadsheetIdValuesRangeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values/:range:append',
    postV4SpreadsheetsSpreadsheetIdValuesRangeAppendHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values/:range:clear',
    postV4SpreadsheetsSpreadsheetIdValuesRangeClearHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values:batchClear',
    postV4SpreadsheetsSpreadsheetIdValuesBatchClearHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values:batchClearByDataFilter',
    postV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/spreadsheets/:spreadsheetId/values:batchGet',
    getV4SpreadsheetsSpreadsheetIdValuesBatchGetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values:batchGetByDataFilter',
    postV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values:batchUpdate',
    postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId/values:batchUpdateByDataFilter',
    postV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId:batchUpdate',
    postV4SpreadsheetsSpreadsheetIdBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/spreadsheets/:spreadsheetId:getByDataFilter',
    postV4SpreadsheetsSpreadsheetIdGetByDataFilterHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
