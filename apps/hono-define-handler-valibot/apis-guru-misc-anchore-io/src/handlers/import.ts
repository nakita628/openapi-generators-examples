import { Hono } from 'hono'
import { postImportImagesHandler } from '../routes'

export const importHandler = new Hono().post(
  '/import/images',
  postImportImagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
