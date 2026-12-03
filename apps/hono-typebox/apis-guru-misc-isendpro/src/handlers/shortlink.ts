import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ShortlinkRequestSchema } from '../components'

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  tbValidator('json', ShortlinkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
