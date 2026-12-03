import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EmbedAllRequestSchema } from '../components'

export const embedAllHandler = new Hono().post(
  '/embed_all',
  tbValidator('json', EmbedAllRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
