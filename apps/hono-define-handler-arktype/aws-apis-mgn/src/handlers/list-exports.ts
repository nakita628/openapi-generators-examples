import { Hono } from 'hono'
import { postListExportsHandler } from '../routes'

export const listExportsHandler = new Hono().post(
  '/ListExports',
  postListExportsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
