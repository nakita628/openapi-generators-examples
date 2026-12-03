import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { DefendDisputeRequestSchema } from '../components'

export const defendDisputeHandler = new Hono().post(
  '/defendDispute',
  sValidator('json', DefendDisputeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
