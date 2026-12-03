import { Hono } from 'hono'
import { postCombinedSubmissionsV2Handler } from '../routes'

export const combinedSubmissionsV2Handler = new Hono().post(
  '/combined_submissions?v=2',
  postCombinedSubmissionsV2Handler(async (c, { json }) => { throw new Error('Not implemented') }),
)
