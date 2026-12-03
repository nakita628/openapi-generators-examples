import { Hono } from 'hono'
import { getFilesInfoHandler } from '../routes'

export const filesInfoHandler = new Hono().get(
  '/files.info',
  getFilesInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
