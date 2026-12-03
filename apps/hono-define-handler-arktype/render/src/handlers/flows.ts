import { Hono } from 'hono'
import { getFlowsHandler, getFlowsFlowIdHandler } from '../routes'

export const flowsHandler = new Hono()
  .get(
    '/flows',
    getFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flows/:flowId',
    getFlowsFlowIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
