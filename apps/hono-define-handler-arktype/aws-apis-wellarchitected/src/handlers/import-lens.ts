import { Hono } from 'hono'
import { putImportLensHandler } from '../routes'

export const importLensHandler = new Hono().put(
  '/importLens',
  putImportLensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
