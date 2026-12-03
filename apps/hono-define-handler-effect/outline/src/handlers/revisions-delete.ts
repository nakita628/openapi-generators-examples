import { Hono } from 'hono'
import { postRevisionsDeleteHandler } from '../routes'

export const revisionsDeleteHandler = new Hono().post(
  '/revisions.delete',
  postRevisionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
