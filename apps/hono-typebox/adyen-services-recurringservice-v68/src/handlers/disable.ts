import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DisableRequestSchema } from '../components'

export const disableHandler = new Hono().post(
  '/disable',
  tbValidator('json', DisableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
