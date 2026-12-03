import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MessagesSearchRequestSchema } from '../components'

export const messagesHandler = new Hono().post(
  '/messages',
  sValidator('json', Schema.toStandardSchemaV1(MessagesSearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
