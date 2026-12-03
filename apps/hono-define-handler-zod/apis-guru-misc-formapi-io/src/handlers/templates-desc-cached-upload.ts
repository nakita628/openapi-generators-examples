import { Hono } from 'hono'
import { postTemplatesDescCachedUploadHandler } from '../routes'

export const templatesDescCachedUploadHandler = new Hono().post(
  '/templates?desc=cached_upload',
  postTemplatesDescCachedUploadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
