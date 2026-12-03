import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TranslateRequestSchema } from '../components'

export const translateHandler = new Hono().post(
  '/translate',
  sValidator('json', TranslateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
