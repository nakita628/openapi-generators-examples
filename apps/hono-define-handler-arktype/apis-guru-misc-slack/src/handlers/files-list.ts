import { Hono } from 'hono'
import { getFilesListHandler } from '../routes'

export const filesListHandler = new Hono().get(
  '/files.list',
  getFilesListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
