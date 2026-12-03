import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TokenizeRequestSchema } from '../components'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  tbValidator('json', TokenizeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
