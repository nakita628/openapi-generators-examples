import { Hono } from 'hono'
import { postCreatepermissionHandler } from '../routes'

export const createpermissionHandler = new Hono().post(
  '/createpermission',
  postCreatepermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
