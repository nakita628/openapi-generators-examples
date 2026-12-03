import { Hono } from 'hono'
import {
  getAdReportTaskHandler,
  postAdReportTaskHandler,
  getAdReportTaskReportTaskIdHandler,
  deleteAdReportTaskReportTaskIdHandler,
} from '../routes'

export const adReportTaskHandler = new Hono()
  .get(
    '/ad_report_task',
    getAdReportTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_report_task',
    postAdReportTaskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_report_task/:report_task_id',
    getAdReportTaskReportTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_report_task/:report_task_id',
    deleteAdReportTaskReportTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
