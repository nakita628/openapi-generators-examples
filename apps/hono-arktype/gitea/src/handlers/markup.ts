import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MarkupOptionSchema } from '../components'

export const markupHandler = new Hono().post(
  '/markup',
  sValidator('json', MarkupOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
