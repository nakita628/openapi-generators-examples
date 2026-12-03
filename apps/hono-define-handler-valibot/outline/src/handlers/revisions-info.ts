import { Hono } from 'hono'
import { postRevisionsInfoHandler } from '../routes'

export const revisionsInfoHandler = new Hono().post(
  '/revisions.info',
  postRevisionsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
