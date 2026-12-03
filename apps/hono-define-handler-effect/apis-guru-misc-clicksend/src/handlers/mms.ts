import { Hono } from 'hono'
import {
  putMmsCancelAllHandler,
  getMmsHistoryExportFilenameFilenameHandler,
  getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateToHandler,
  postMmsPriceHandler,
  getMmsReceiptsHandler,
  putMmsReceiptsReadHandler,
  getMmsReceiptsMessageIdHandler,
  postMmsSendHandler,
  putMmsMessageIdCancelHandler,
} from '../routes'

export const mmsHandler = new Hono()
  .put(
    '/mms/cancel-all',
    putMmsCancelAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mms/history/export?filename=:filename',
    getMmsHistoryExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mms/history?q=:q&order_by=:order_by&date_from=:date_from&date_to=:date_to',
    getMmsHistoryQQOrderByOrderByDateFromDateFromDateToDateToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mms/price',
    postMmsPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mms/receipts',
    getMmsReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mms/receipts-read',
    putMmsReceiptsReadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mms/receipts/:message_id',
    getMmsReceiptsMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mms/send',
    postMmsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mms/:message_id/cancel',
    putMmsMessageIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
