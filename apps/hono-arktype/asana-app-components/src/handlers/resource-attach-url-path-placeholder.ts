import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AttachResourceRequestSchema } from '../components'

export const resourceAttachUrlPathPlaceholderHandler = new Hono().post(
  '/resource_attach_url_path_placeholder',
  sValidator('json', AttachResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
