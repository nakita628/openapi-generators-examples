import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DisableRequestSchema } from '../components'

export const disableHandler = new Hono().post(
  '/disable',
  sValidator('json', DisableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
