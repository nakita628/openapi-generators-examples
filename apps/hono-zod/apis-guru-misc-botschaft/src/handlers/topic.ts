import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  sValidator('param', z.object({ topic_name: z.string() })),
  sValidator(
    'query',
    z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
  ),
  sValidator('header', z.object({ authorization: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
