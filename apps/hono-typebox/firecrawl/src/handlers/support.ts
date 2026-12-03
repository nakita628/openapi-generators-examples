import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SupportAskRequestSchema } from '../components'

export const supportHandler = new Hono().post(
  '/support/ask',
  tbValidator('json', SupportAskRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
