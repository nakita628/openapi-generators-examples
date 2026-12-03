import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputStringSchema } from '../components'

export const encodeStringHandler = new Hono().post(
  '/EncodeString',
  tbValidator('json', InputStringSchema),
  (c) => { throw new Error('Not implemented') },
)
