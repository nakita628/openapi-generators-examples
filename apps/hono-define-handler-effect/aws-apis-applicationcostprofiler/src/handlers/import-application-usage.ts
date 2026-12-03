import { Hono } from 'hono'
import { postImportApplicationUsageHandler } from '../routes'

export const importApplicationUsageHandler = new Hono().post(
  '/importApplicationUsage',
  postImportApplicationUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
