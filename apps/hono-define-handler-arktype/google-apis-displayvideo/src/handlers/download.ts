import { Hono } from 'hono'
import { getDownloadResourceNameHandler } from '../routes'

export const downloadHandler = new Hono().get(
  '/download/:resourceName',
  getDownloadResourceNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
