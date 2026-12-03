import { Hono } from 'hono'
import {
  getFaxHistoryExportFilenameFilenameHandler,
  getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderByHandler,
  postFaxPriceHandler,
  getFaxReceiptsHandler,
  postFaxReceiptsHandler,
  putFaxReceiptsReadHandler,
  getFaxReceiptsMessageIdHandler,
  postFaxSendHandler,
} from '../routes'

export const faxHandler = new Hono()
  .get(
    '/fax/history/export?filename=:filename',
    getFaxHistoryExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax/history?date_from=:date_from&date_to=:date_to&q=:q&order_by=:order_by',
    getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderByHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fax/price',
    postFaxPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax/receipts',
    getFaxReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fax/receipts',
    postFaxReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fax/receipts-read',
    putFaxReceiptsReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fax/receipts/:message_id',
    getFaxReceiptsMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/fax/send',
    postFaxSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
