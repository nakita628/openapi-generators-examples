import { Hono } from 'hono'
import { putImportComponentHandler } from '../routes'

export const importComponentHandler = new Hono().put(
  '/ImportComponent',
  putImportComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
