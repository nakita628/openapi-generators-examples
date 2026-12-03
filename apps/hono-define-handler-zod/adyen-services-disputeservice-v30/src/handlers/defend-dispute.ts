import { Hono } from 'hono'
import { postDefendDisputeHandler } from '../routes'

export const defendDisputeHandler = new Hono().post(
  '/defendDispute',
  postDefendDisputeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
