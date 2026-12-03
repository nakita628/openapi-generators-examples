import { Hono } from 'hono'
import { postGetBlockHandler } from '../routes'

export const getBlockHandler = new Hono().post(
  '/getBlock',
  postGetBlockHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
