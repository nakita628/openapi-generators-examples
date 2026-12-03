import { Hono } from 'hono'
import { postCreateFlowHandler } from '../routes'

export const createFlowHandler = new Hono().post(
  '/create-flow',
  postCreateFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
