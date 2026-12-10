import { Hono } from 'hono'
import { postImportHandler } from '../routes'

export const importHandler = new Hono().post(
  '/import',
  postImportHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
