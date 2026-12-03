import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CashOutInfoSchema } from '../components'

export const cashoutsHandler = new Hono().post(
  '/cashouts',
  sValidator('json', CashOutInfoSchema),
  (c) => { throw new Error('Not implemented') },
)
