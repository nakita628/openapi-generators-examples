import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MarkupOptionSchema } from '../components'

export const markupHandler = new Hono().post(
  '/markup',
  tbValidator('json', MarkupOptionSchema),
  (c) => { throw new Error('Not implemented') },
)
