import { Hono } from 'hono'
import { postRevisionsExportHandler } from '../routes'

export const revisionsExportHandler = new Hono().post(
  '/revisions.export',
  postRevisionsExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
