import { Hono } from 'hono'
import { postDeleteJobHandler } from '../routes'

export const deleteJobHandler = new Hono().post(
  '/DeleteJob',
  postDeleteJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
