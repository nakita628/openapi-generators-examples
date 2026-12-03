import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReversalRequestSchema } from '../components'

export const reversalHandler = new Hono().post(
  '/reversal',
  tbValidator('json', ReversalRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
