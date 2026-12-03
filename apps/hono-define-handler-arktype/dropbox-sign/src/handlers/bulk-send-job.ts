import { Hono } from 'hono'
import { getBulkSendJobBulkSendJobIdHandler, getBulkSendJobListHandler } from '../routes'

export const bulkSendJobHandler = new Hono()
  .get(
    '/bulk_send_job/:bulk_send_job_id',
    getBulkSendJobBulkSendJobIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bulk_send_job/list',
    getBulkSendJobListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
