import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DecodeRequestSchema } from '../components'

export const decodeHandler = new Hono().post(
  '/decode',
  sValidator('json', DecodeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
