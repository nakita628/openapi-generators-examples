import { Hono } from 'hono'
import { getDocgenBatchJobsBatchIdHandler } from '../routes'

export const docgenBatchJobsHandler = new Hono().get(
  '/docgen_batch_jobs/:batch_id',
  getDocgenBatchJobsBatchIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
