import { Hono } from 'hono'
import { postActionDeleteMessageHandler } from '../routes'

export const actionDeleteMessageHandler = new Hono().post(
  '/#Action=DeleteMessage',
  postActionDeleteMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
