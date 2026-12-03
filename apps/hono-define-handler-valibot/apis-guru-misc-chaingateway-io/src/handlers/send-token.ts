import { Hono } from 'hono'
import { postSendTokenHandler } from '../routes'

export const sendTokenHandler = new Hono().post(
  '/sendToken',
  postSendTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
