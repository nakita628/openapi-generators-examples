import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DefendDisputeRequestSchema } from '../components'

export const defendDisputeHandler = new Hono().post(
  '/defendDispute',
  tbValidator('json', DefendDisputeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
