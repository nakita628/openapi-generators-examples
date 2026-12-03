import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AttachResourceRequestSchema } from '../components'

export const resourceAttachUrlPathPlaceholderHandler = new Hono().post(
  '/resource_attach_url_path_placeholder',
  sValidator('json', Schema.toStandardSchemaV1(AttachResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
