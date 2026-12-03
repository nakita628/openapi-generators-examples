import { Hono } from 'hono'
import { getPreviewsFileIdIndexHandler } from '../routes'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  getPreviewsFileIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
