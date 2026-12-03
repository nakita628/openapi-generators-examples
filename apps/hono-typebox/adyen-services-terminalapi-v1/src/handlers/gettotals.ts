import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetTotalsRequestSchema } from '../components'

export const gettotalsHandler = new Hono().post(
  '/gettotals',
  tbValidator('json', GetTotalsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
