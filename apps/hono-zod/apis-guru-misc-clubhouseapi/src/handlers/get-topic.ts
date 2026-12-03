import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getTopicHandler = new Hono().post(
  '/get_topic',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
