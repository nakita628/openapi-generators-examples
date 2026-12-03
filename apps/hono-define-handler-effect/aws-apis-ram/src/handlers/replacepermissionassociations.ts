import { Hono } from 'hono'
import { postReplacepermissionassociationsHandler } from '../routes'

export const replacepermissionassociationsHandler = new Hono().post(
  '/replacepermissionassociations',
  postReplacepermissionassociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
