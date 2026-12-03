import { Hono } from 'hono'
import {
  getSubmissionsHandler,
  postSubmissionsBatchesHandler,
  getSubmissionsBatchesSubmissionBatchIdHandler,
  getSubmissionsSubmissionIdHandler,
  deleteSubmissionsSubmissionIdHandler,
} from '../routes'

export const submissionsHandler = new Hono()
  .get(
    '/submissions',
    getSubmissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/submissions/batches',
    postSubmissionsBatchesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/submissions/batches/:submission_batch_id',
    getSubmissionsBatchesSubmissionBatchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/submissions/:submission_id',
    getSubmissionsSubmissionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/submissions/:submission_id',
    deleteSubmissionsSubmissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
