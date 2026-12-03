import { Hono } from 'hono'
import { postListpermissionassociationsHandler } from '../routes'

export const listpermissionassociationsHandler = new Hono().post(
  '/listpermissionassociations',
  postListpermissionassociationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
