import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EmbedAllRequestSchema } from '../components'

export const embedAllHandler = new Hono().post(
  '/embed_all',
  sValidator('json', EmbedAllRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
