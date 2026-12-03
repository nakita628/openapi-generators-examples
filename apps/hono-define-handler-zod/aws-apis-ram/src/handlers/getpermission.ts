import { Hono } from 'hono'
import { postGetpermissionHandler } from '../routes'

export const getpermissionHandler = new Hono().post(
  '/getpermission',
  postGetpermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
