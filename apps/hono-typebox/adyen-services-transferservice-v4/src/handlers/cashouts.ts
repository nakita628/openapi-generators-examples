import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CashOutInfoSchema } from '../components'

export const cashoutsHandler = new Hono().post(
  '/cashouts',
  tbValidator('json', CashOutInfoSchema),
  (c) => { throw new Error('Not implemented') },
)
