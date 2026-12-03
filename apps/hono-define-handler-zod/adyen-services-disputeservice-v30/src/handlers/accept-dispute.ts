import { Hono } from 'hono'
import { postAcceptDisputeHandler } from '../routes'

export const acceptDisputeHandler = new Hono().post(
  '/acceptDispute',
  postAcceptDisputeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
