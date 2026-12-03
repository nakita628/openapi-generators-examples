import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  sValidator('param', type({ topic_name: 'string' })),
  sValidator('query', type({ 'message?': 'string', 'base64_message?': 'string' })),
  sValidator('header', type({ 'authorization?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
