import { Hono } from 'hono'
import { postCallsUpdateHandler } from '../routes'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  postCallsUpdateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
