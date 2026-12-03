import { Hono } from 'hono'
import { getSubmissionsSubmissionIdHandler, deleteSubmissionsSubmissionIdHandler } from '../routes'

export const submissionsHandler = new Hono()
  .get(
    '/submissions/:submission_id',
    getSubmissionsSubmissionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/submissions/:submission_id',
    deleteSubmissionsSubmissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
