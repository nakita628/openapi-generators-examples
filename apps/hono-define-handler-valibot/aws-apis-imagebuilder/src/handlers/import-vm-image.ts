import { Hono } from 'hono'
import { putImportVmImageHandler } from '../routes'

export const importVmImageHandler = new Hono().put(
  '/ImportVmImage',
  putImportVmImageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
