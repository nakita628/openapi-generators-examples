import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TokenizeRequestSchema } from '../components'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  sValidator('json', TokenizeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
