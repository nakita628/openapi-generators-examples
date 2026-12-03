import { Hono } from 'hono'
import { postGetQueryStateHandler } from '../routes'

export const getQueryStateHandler = new Hono().post(
  '/GetQueryState',
  postGetQueryStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
