import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReversalRequestSchema } from '../components'

export const reversalHandler = new Hono().post(
  '/reversal',
  sValidator('json', ReversalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
