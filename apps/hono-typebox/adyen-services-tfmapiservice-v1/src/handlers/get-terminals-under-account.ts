import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { GetTerminalsUnderAccountRequestSchema } from '../components'

export const getTerminalsUnderAccountHandler = new Hono().post(
  '/getTerminalsUnderAccount',
  tbValidator('json', GetTerminalsUnderAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
