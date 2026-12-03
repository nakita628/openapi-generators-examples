import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ShortlinkRequestSchema } from '../components'

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  sValidator('json', Schema.toStandardSchemaV1(ShortlinkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
