import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetTotalsRequestSchema } from '../components'

export const gettotalsHandler = new Hono().post(
  '/gettotals',
  sValidator('json', GetTotalsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
