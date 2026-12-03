import { Hono } from 'hono'
import { postDeleteSourceServerHandler } from '../routes'

export const deleteSourceServerHandler = new Hono().post(
  '/DeleteSourceServer',
  postDeleteSourceServerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
