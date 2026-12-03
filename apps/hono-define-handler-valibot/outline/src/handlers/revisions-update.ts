import { Hono } from 'hono'
import { postRevisionsUpdateHandler } from '../routes'

export const revisionsUpdateHandler = new Hono().post(
  '/revisions.update',
  postRevisionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
