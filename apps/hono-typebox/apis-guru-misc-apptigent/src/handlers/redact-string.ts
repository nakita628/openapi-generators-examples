import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputRedactStringSchema } from '../components'

export const redactStringHandler = new Hono().post(
  '/RedactString',
  tbValidator('json', InputRedactStringSchema),
  (c) => { throw new Error('Not implemented') },
)
