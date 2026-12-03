import { Hono } from 'hono'
import { postStartImportHandler } from '../routes'

export const startImportHandler = new Hono().post(
  '/StartImport',
  postStartImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
