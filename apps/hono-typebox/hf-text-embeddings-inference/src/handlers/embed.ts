import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EmbedRequestSchema } from '../components'

export const embedHandler = new Hono().post(
  '/embed',
  tbValidator('json', EmbedRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
