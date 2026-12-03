import { Hono } from 'hono'
import { postStartFlowHandler } from '../routes'

export const startFlowHandler = new Hono().post(
  '/start-flow',
  postStartFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
