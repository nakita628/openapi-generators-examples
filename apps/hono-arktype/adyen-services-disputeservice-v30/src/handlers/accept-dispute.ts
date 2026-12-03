import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AcceptDisputeRequestSchema } from '../components'

export const acceptDisputeHandler = new Hono().post(
  '/acceptDispute',
  sValidator('json', AcceptDisputeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
