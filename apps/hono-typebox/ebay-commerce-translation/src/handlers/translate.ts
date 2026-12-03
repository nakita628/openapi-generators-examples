import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TranslateRequestSchema } from '../components'

export const translateHandler = new Hono().post(
  '/translate',
  tbValidator('json', TranslateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
