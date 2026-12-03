import { Hono } from 'hono'
import { postSendMediaGroupHandler } from '../routes'

export const sendMediaGroupHandler = new Hono().post(
  '/sendMediaGroup',
  postSendMediaGroupHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
