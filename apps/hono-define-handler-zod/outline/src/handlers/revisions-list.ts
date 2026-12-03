import { Hono } from 'hono'
import { postRevisionsListHandler } from '../routes'

export const revisionsListHandler = new Hono().post(
  '/revisions.list',
  postRevisionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
