import { Hono } from 'hono'
import { postRecordActionTrailsHandler } from '../routes'

export const recordActionTrailsHandler = new Hono().post(
  '/record_action_trails',
  postRecordActionTrailsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
