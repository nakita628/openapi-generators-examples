import { Hono } from 'hono'
import { postSendLocationHandler } from '../routes'

export const sendLocationHandler = new Hono().post(
  '/sendLocation',
  postSendLocationHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
