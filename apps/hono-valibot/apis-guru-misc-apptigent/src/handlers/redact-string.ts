import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputRedactStringSchema } from '../components'

export const redactStringHandler = new Hono().post(
  '/RedactString',
  sValidator('json', InputRedactStringSchema),
  (c) => { throw new Error('Not implemented') },
)
