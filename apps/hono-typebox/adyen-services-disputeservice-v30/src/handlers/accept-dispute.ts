import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AcceptDisputeRequestSchema } from '../components'

export const acceptDisputeHandler = new Hono().post(
  '/acceptDispute',
  tbValidator('json', AcceptDisputeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
