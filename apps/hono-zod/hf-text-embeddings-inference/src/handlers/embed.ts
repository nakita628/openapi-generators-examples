import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EmbedRequestSchema } from '../components'

export const embedHandler = new Hono().post(
  '/embed',
  sValidator('json', EmbedRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
