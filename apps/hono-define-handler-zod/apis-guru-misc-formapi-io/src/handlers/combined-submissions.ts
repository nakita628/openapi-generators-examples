import { Hono } from 'hono'
import {
  getCombinedSubmissionsHandler,
  postCombinedSubmissionsHandler,
  getCombinedSubmissionsCombinedSubmissionIdHandler,
  deleteCombinedSubmissionsCombinedSubmissionIdHandler,
} from '../routes'

export const combinedSubmissionsHandler = new Hono()
  .get(
    '/combined_submissions',
    getCombinedSubmissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/combined_submissions',
    postCombinedSubmissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/combined_submissions/:combined_submission_id',
    getCombinedSubmissionsCombinedSubmissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/combined_submissions/:combined_submission_id',
    deleteCombinedSubmissionsCombinedSubmissionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
