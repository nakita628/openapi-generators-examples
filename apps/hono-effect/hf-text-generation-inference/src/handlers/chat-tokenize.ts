import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ChatRequestSchema } from '../components'

export const chatTokenizeHandler = new Hono().post(
  '/chat_tokenize',
  sValidator('json', Schema.toStandardSchemaV1(ChatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
