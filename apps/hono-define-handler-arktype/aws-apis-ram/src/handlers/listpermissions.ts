import { Hono } from 'hono'
import { postListpermissionsHandler } from '../routes'

export const listpermissionsHandler = new Hono().post(
  '/listpermissions',
  postListpermissionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
