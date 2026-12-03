import { Hono } from 'hono'
import { postDeleteFlowHandler } from '../routes'

export const deleteFlowHandler = new Hono().post(
  '/delete-flow',
  postDeleteFlowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
