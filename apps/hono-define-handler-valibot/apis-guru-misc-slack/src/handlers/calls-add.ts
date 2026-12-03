import { Hono } from 'hono'
import { postCallsAddHandler } from '../routes'

export const callsAddHandler = new Hono().post(
  '/calls.add',
  postCallsAddHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
