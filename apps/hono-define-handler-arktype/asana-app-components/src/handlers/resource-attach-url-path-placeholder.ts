import { Hono } from 'hono'
import { postResourceAttachUrlPathPlaceholderHandler } from '../routes'

export const resourceAttachUrlPathPlaceholderHandler = new Hono().post(
  '/resource_attach_url_path_placeholder',
  postResourceAttachUrlPathPlaceholderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
