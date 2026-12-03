import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AttachResourceRequestSchema } from '../components'

export const resourceAttachUrlPathPlaceholderHandler = new Hono().post(
  '/resource_attach_url_path_placeholder',
  tbValidator('json', AttachResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
