import { Hono } from 'hono'
import { postSendpasswordHandler } from '../routes'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  postSendpasswordHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
