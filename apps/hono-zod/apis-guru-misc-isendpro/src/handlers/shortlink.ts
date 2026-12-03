import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ShortlinkRequestSchema } from '../components'

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  sValidator('json', ShortlinkRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
