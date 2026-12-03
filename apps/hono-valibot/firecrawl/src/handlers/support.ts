import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SupportAskRequestSchema } from '../components'

export const supportHandler = new Hono().post(
  '/support/ask',
  sValidator('json', SupportAskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
