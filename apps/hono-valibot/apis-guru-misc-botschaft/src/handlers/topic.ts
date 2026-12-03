import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  sValidator('param', v.object({ topic_name: v.string() })),
  sValidator('query', v.partial(v.object({ message: v.string(), base64_message: v.string() }))),
  sValidator('header', v.partial(v.object({ authorization: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
