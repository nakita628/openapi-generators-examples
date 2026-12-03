import { Hono } from 'hono'
import { postCallsEndHandler } from '../routes'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  postCallsEndHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
