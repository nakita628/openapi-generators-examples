import { Hono } from 'hono'
import { getJobsExportHandler, getJobsExportExportIdHandler } from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs/export',
    getJobsExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/export/:export_id',
    getJobsExportExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
