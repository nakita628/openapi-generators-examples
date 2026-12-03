import { Hono } from 'hono'
import { postGetGroupHandler } from '../routes'

export const getGroupHandler = new Hono().post(
  '/GetGroup',
  postGetGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
