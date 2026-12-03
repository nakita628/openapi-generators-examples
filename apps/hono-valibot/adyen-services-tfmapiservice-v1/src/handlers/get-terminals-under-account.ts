import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { GetTerminalsUnderAccountRequestSchema } from '../components'

export const getTerminalsUnderAccountHandler = new Hono().post(
  '/getTerminalsUnderAccount',
  sValidator('json', GetTerminalsUnderAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
