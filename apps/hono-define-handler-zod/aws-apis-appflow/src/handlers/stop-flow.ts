import { Hono } from 'hono'
import { postStopFlowHandler } from '../routes'

export const stopFlowHandler = new Hono().post(
  '/stop-flow',
  postStopFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
