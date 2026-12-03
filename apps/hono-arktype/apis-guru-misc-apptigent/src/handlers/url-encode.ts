import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputStringSchema } from '../components'

export const urlEncodeHandler = new Hono().post(
  '/URLEncode',
  sValidator('json', InputStringSchema),
  (c) => { throw new Error('Not implemented') },
)
