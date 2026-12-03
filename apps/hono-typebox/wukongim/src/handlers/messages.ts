import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MessagesSearchRequestSchema } from '../components'

export const messagesHandler = new Hono().post(
  '/messages',
  tbValidator('json', MessagesSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
