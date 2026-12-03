import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MessagesSearchRequestSchema } from '../components'

export const messagesHandler = new Hono().post(
  '/messages',
  sValidator('json', MessagesSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
