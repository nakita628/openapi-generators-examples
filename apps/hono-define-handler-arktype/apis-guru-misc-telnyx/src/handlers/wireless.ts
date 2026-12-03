import { Hono } from 'hono'
import {
  getWirelessDetailRecordsReportsHandler,
  postWirelessDetailRecordsReportsHandler,
  getWirelessDetailRecordsReportsIdHandler,
  deleteWirelessDetailRecordsReportsIdHandler,
} from '../routes'

export const wirelessHandler = new Hono()
  .get(
    '/wireless/detail_records_reports',
    getWirelessDetailRecordsReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wireless/detail_records_reports',
    postWirelessDetailRecordsReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wireless/detail_records_reports/:id',
    getWirelessDetailRecordsReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/wireless/detail_records_reports/:id',
    deleteWirelessDetailRecordsReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
