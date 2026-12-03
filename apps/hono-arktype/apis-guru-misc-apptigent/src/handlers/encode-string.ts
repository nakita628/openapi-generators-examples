import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputStringSchema } from '../components'

export const encodeStringHandler = new Hono().post(
  '/EncodeString',
  sValidator('json', InputStringSchema),
  (c) => { throw new Error('Not implemented') },
)
