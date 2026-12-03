import { Hono } from 'hono'
import { postGetGroupHandler } from '../routes'

export const getGroupHandler = new Hono().post(
  '/get-group',
  postGetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
