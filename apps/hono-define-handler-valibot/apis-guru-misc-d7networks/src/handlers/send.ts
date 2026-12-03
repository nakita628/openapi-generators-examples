import { Hono } from 'hono'
import { postSendHandler } from '../routes'

export const sendHandler = new Hono().post(
  '/send',
  postSendHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
