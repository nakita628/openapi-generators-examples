import { Hono } from 'hono'
import { postUpdateFlowHandler } from '../routes'

export const updateFlowHandler = new Hono().post(
  '/update-flow',
  postUpdateFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
