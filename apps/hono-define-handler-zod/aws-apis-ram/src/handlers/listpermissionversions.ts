import { Hono } from 'hono'
import { postListpermissionversionsHandler } from '../routes'

export const listpermissionversionsHandler = new Hono().post(
  '/listpermissionversions',
  postListpermissionversionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
