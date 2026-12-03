import { Hono } from 'hono'
import { postCopyMessageHandler } from '../routes'

export const copyMessageHandler = new Hono().post(
  '/copyMessage',
  postCopyMessageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
