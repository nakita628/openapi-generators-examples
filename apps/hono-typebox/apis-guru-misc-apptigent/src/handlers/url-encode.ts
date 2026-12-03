import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputStringSchema } from '../components'

export const urlEncodeHandler = new Hono().post(
  '/URLEncode',
  tbValidator('json', InputStringSchema),
  (c) => { throw new Error('Not implemented') },
)
